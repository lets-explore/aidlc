import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToastService } from '../services/toast.service';

type SecurityMenuViewProps = {
  systemDomain: string;
  baseUrl: string;
  currentUserKid: string;
};

type RoleAssignment = {
  userId: string;
  role: 'Product Engineer' | 'Product Admin';
};

type SecurityStateResponse = {
  ok: boolean;
  security: {
    domain: string;
    authenticatedUsers: string[];
    roleAssignments: RoleAssignment[];
    lastUpdated: string;
  };
  error?: string;
};

type UsersResponse = {
  ok: boolean;
  users: string[];
  error?: string;
};

type DomainResponse = {
  ok: boolean;
  domain: string;
  error?: string;
};

type RoleAssignmentsResponse = {
  ok: boolean;
  roleAssignments: RoleAssignment[];
  error?: string;
};

export default function SecurityMenuView({ systemDomain, baseUrl, currentUserKid }: SecurityMenuViewProps) {
  const [domainInput, setDomainInput] = useState(systemDomain);
  const [domainSaved, setDomainSaved] = useState(false);
  const [authenticatedUsers, setAuthenticatedUsers] = useState<string[]>([]);
  const [userKidInput, setUserKidInput] = useState('');
  const [roleAssignments, setRoleAssignments] = useState<RoleAssignment[]>([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedRole, setSelectedRole] = useState<'Product Engineer' | 'Product Admin'>('Product Engineer');
  const [roleSearchInput, setRoleSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { showErrorToast, Toast } = useToastService({ durationMs: 5000, className: 'security-toast' });

  const normalizedBaseUrl = useMemo(() => baseUrl.replace(/\/$/, ''), [baseUrl]);

  const parseJsonOrThrow = useCallback(async <T,>(response: Response): Promise<T> => {
    const payload = (await response.json()) as T;
    if (!response.ok) {
      const maybeError = payload as { error?: string };
      throw new Error(maybeError.error || `Request failed with status ${response.status}`);
    }

    return payload;
  }, []);

  const request = useCallback(
    async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const url = `${normalizedBaseUrl}${path}`;
      const response = await fetch(url, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          'x-user-kid': currentUserKid,
          ...(init?.headers || {})
        }
      });

      return parseJsonOrThrow<T>(response);
    },
    [currentUserKid, normalizedBaseUrl, parseJsonOrThrow]
  );

  const loadSecurityState = useCallback(async (): Promise<void> => {
    setLoading(true);

    try {
      const result = await request<SecurityStateResponse>('/api/security');
      setDomainInput(result.security.domain || systemDomain);
      setAuthenticatedUsers(result.security.authenticatedUsers || []);
      setRoleAssignments(result.security.roleAssignments || []);
      setDomainSaved(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setDomainInput(systemDomain);
      setAuthenticatedUsers([]);
      setRoleAssignments([]);
    } finally {
      setLoading(false);
    }
  }, [request, showErrorToast, systemDomain]);

  useEffect(() => {
    void loadSecurityState();
  }, [loadSecurityState]);

  const handleSaveDomain = async () => {
    const domain = domainInput.trim();
    if (!domain) {
      return;
    }

    setSubmitting(true);

    try {
      const result = await request<DomainResponse>('/api/security/domain', {
        method: 'PUT',
        body: JSON.stringify({ domain })
      });

      setDomainInput(result.domain);
      setDomainSaved(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
      setDomainSaved(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddUser = async () => {
    const userId = userKidInput.trim();
    if (!userId || authenticatedUsers.includes(userId)) {
      return;
    }

    setSubmitting(true);

    try {
      const result = await request<UsersResponse>('/api/security/users', {
        method: 'POST',
        body: JSON.stringify({ userId })
      });

      setAuthenticatedUsers(result.users || []);
      setUserKidInput('');
      setSelectedUserId('');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveUser = async (userId: string) => {
    setSubmitting(true);

    try {
      const result = await request<UsersResponse & RoleAssignmentsResponse>(
        `/api/security/users/${encodeURIComponent(userId)}`,
        {
          method: 'DELETE'
        }
      );

      setAuthenticatedUsers(result.users || []);
      setRoleAssignments(result.roleAssignments || []);
      setSelectedUserId((current) => (current === userId ? '' : current));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAssignRole = async () => {
    if (!selectedUserId || !selectedRole) {
      return;
    }

    setSubmitting(true);

    try {
      const result = await request<RoleAssignmentsResponse>('/api/security/roles', {
        method: 'POST',
        body: JSON.stringify({ userId: selectedUserId, role: selectedRole })
      });

      setRoleAssignments(result.roleAssignments || []);
      setSelectedUserId('');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveRole = async (userId: string) => {
    setSubmitting(true);

    try {
      const result = await request<RoleAssignmentsResponse>(
        `/api/security/roles/${encodeURIComponent(userId)}`,
        {
          method: 'DELETE'
        }
      );

      setRoleAssignments(result.roleAssignments || []);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showErrorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  const unassignedUsers = authenticatedUsers.filter(
    (userId) => !roleAssignments.find((a) => a.userId === userId)
  );

  const filteredRoleAssignments = roleAssignments.filter((assignment) =>
    assignment.userId.toLowerCase().includes(roleSearchInput.toLowerCase())
  );

  return (
    <section className="panel menu-panel">
      <div className="menu-view-grid security-layout-grid">
        <div className="security-left-stack">
          <div className="menu-view-card security-section-card">
            <div className="security-section-header">
              <h3>Domain Registration</h3>
              <span className="security-chip">Required</span>
            </div>

            <div className="security-input-grid">
              <label htmlFor="security-domain-input">Network Domain(s)</label>
              <input
                id="security-domain-input"
                value={domainInput}
                onChange={(event) => {
                  setDomainInput(event.target.value);
                  setDomainSaved(false);
                }}
                placeholder="Ex: contoso.com"
              />

              <div className="security-save-row">
                <button
                  type="button"
                  onClick={() => {
                    void handleSaveDomain();
                  }}
                  disabled={!domainInput.trim() || submitting || loading}
                >
                  Save Domain
                </button>
                {domainSaved ? <span className="security-save-note">Saved</span> : null}
              </div>
            </div>
          </div>

          <div className="menu-view-card security-section-card">
            <div className="security-section-header">
              <h3>Authorization</h3>
              <span className="security-chip">Optional</span>
            </div>

            <div className="security-input-grid">
              {authenticatedUsers.length === 0 ? (
                <p className="security-no-users">Add users in the Authentication section first.</p>
              ) : (
                <>
                  <label htmlFor="security-user-select">Select User</label>
                  <select
                    id="security-user-select"
                    value={selectedUserId}
                    onChange={(event) => setSelectedUserId(event.target.value)}
                  >
                    <option value="">Choose a user</option>
                    {unassignedUsers.map((userId) => (
                      <option key={userId} value={userId}>
                        {userId}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="security-role-select">Role</label>
                  <select
                    id="security-role-select"
                    value={selectedRole}
                    onChange={(event) =>
                      setSelectedRole(event.target.value as 'Product Engineer' | 'Product Admin')
                    }
                  >
                    <option value="Product Engineer">Product Engineer</option>
                    <option value="Product Admin">Product Admin</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      void handleAssignRole();
                    }}
                    disabled={!selectedUserId || submitting || loading}
                    className="security-assign-btn"
                  >
                    Assign Role
                  </button>
                </>
              )}

              <div className="security-roles-section">
                <h4 className="security-roles-title">Role Assignments</h4>
                <input
                  type="text"
                  value={roleSearchInput}
                  onChange={(event) => setRoleSearchInput(event.target.value)}
                  placeholder="Search by user KID..."
                  className="security-role-search-input"
                />
                {filteredRoleAssignments.length > 0 ? (
                  <div className="security-role-item-container">
                    {filteredRoleAssignments.map((assignment) => (
                      <div key={assignment.userId} className="security-role-item">
                        <div className="security-role-info">
                          <span className="security-role-user">{assignment.userId}</span>
                          <span className="security-role-badge">{assignment.role}</span>
                        </div>
                        <button
                          type="button"
                          className="security-role-remove-btn"
                          onClick={() => {
                            void handleRemoveRole(assignment.userId);
                          }}
                          disabled={submitting || loading}
                          aria-label={`Remove role for ${assignment.userId}`}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-text">{roleSearchInput ? 'No matching assignments.' : 'No role assignments yet.'}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="security-right-stack">
          <div className="menu-view-card security-section-card">
            <div className="security-section-header">
              <h3>Authentication</h3>
              <span className="security-chip">Required</span>
            </div>

            <div className="security-input-grid">
              <label htmlFor="security-kid-input">User KID</label>
              <div className="security-input-row">
                <input
                  id="security-kid-input"
                  value={userKidInput}
                  onChange={(event) => setUserKidInput(event.target.value)}
                  onKeyPress={(event) => {
                    if (event.key === 'Enter') {
                      handleAddUser();
                    }
                  }}
                  placeholder="Enter user KID (e.g., user@contoso.com), entitled to access the system."
                />
                <button
                  type="button"
                  onClick={() => {
                    void handleAddUser();
                  }}
                  disabled={!userKidInput.trim() || authenticatedUsers.includes(userKidInput.trim()) || submitting || loading}
                >
                  Add User
                </button>
              </div>

              <div className="security-users-list">
                {authenticatedUsers.length > 0 ? (
                  <div className="security-user-item-container">
                    {authenticatedUsers.map((userId) => (
                      <div key={userId} className="security-user-item">
                        <span className="security-user-kid">{userId}</span>
                        <button
                          type="button"
                          className="security-user-remove-btn"
                          onClick={() => {
                            void handleRemoveUser(userId);
                          }}
                          disabled={submitting || loading}
                          aria-label={`Remove ${userId}`}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-text">No authenticated users yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {Toast}
    </section>
  );
}
