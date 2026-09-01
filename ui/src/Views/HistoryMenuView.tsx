import { useMemo, useRef, useState } from 'react';
import { useAvailableHeight } from '../hooks/useAvailableHeight';

type HistoryEvent = {
  id: string;
  timestamp: string;
  workItem: string;
  type: 'execution' | 'validation' | 'deployment' | 'error';
  status: 'completed' | 'pending' | 'failed';
  duration: string;
  details: string;
};

type StateFlowEvent = {
  id: string;
  state: string;
  timestamp: string;
  description: string;
};

const generateStateFlowHistory = (workItemId: string): StateFlowEvent[] => {
  const stateFlows: Record<string, StateFlowEvent[]> = {
    'WI-8448': [
      { id: 'sf-001', state: 'New', timestamp: '3 days ago', description: 'Work item created' },
      { id: 'sf-002', state: 'In Analysis', timestamp: '2 days ago', description: 'Scope and requirements defined' },
      { id: 'sf-003', state: 'In Development', timestamp: '1 day ago', description: 'Implementation started' },
      { id: 'sf-004', state: 'Ready for Review', timestamp: '5 hours ago', description: 'Code complete, awaiting review' },
      { id: 'sf-005', state: 'In Review', timestamp: '2 hours ago', description: 'Code review in progress' },
      { id: 'sf-006', state: 'Approved', timestamp: '30 min ago', description: 'Approved for deployment' }
    ],
    'WI-8440': [
      { id: 'sf-001', state: 'New', timestamp: '5 days ago', description: 'Work item created' },
      { id: 'sf-002', state: 'In Analysis', timestamp: '4 days ago', description: 'Requirements gathered' },
      { id: 'sf-003', state: 'In Development', timestamp: '2 days ago', description: 'Implementation in progress' },
      { id: 'sf-004', state: 'Completed', timestamp: '6 hours ago', description: 'Work completed and deployed' }
    ],
    'WI-8436': [
      { id: 'sf-001', state: 'New', timestamp: '1 week ago', description: 'Work item created' },
      { id: 'sf-002', state: 'In Development', timestamp: '5 days ago', description: 'Development started' },
      { id: 'sf-003', state: 'Completed', timestamp: '6 hours ago', description: 'Deployed to production' }
    ]
  };
  
  return stateFlows[workItemId] || [];
};

const generateHistoryEvents = (): HistoryEvent[] => {
  return [
    {
      id: 'evt-001',
      timestamp: '2 hours ago',
      workItem: 'WI-8448',
      type: 'execution',
      status: 'completed',
      duration: '8m 24s',
      details: 'Reverse engineer completed for authentication module'
    },
    {
      id: 'evt-002',
      timestamp: '4 hours ago',
      workItem: 'WI-8440',
      type: 'validation',
      status: 'completed',
      duration: '3m 12s',
      details: 'Policy validation passed all compliance checks'
    },
    {
      id: 'evt-003',
      timestamp: '6 hours ago',
      workItem: 'WI-8436',
      type: 'deployment',
      status: 'completed',
      duration: '5m 47s',
      details: 'Deployment to staging environment successful'
    },
    {
      id: 'evt-004',
      timestamp: '1 day ago',
      workItem: 'WI-8427',
      type: 'execution',
      status: 'completed',
      duration: '12m 15s',
      details: 'Bootstrap scaffolding generated for new feature'
    },
    {
      id: 'evt-005',
      timestamp: '2 days ago',
      workItem: 'WI-8421',
      type: 'validation',
      status: 'failed',
      duration: '2m 33s',
      details: 'Architecture mismatch detected in codebase scan'
    },
    {
      id: 'evt-006',
      timestamp: '3 days ago',
      workItem: 'WI-8410',
      type: 'execution',
      status: 'completed',
      duration: '9m 08s',
      details: 'Scan completed for brownfield adaptation'
    }
  ];
};

const getEventIcon = (type: HistoryEvent['type']): string => {
  switch (type) {
    case 'execution':
      return '⚙️';
    case 'validation':
      return '✓';
    case 'deployment':
      return '🚀';
    case 'error':
      return '⚠️';
    default:
      return '•';
  }
};

const getEventTypeLabel = (type: HistoryEvent['type']): string => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};

const getStatusClass = (status: HistoryEvent['status']): string => {
  switch (status) {
    case 'completed':
      return 'history-event-status-completed';
    case 'pending':
      return 'history-event-status-pending';
    case 'failed':
      return 'history-event-status-failed';
    default:
      return '';
  }
};

export default function HistoryMenuView() {
  const events = useMemo(() => generateHistoryEvents(), []);
  const [searchWorkItem, setSearchWorkItem] = useState<string>('');
  const viewRef = useRef<HTMLElement | null>(null);
  const availableHeight = useAvailableHeight(viewRef, 16);
  
  const completedCount = events.filter((e) => e.status === 'completed').length;
  const failedCount = events.filter((e) => e.status === 'failed').length;
  const pendingCount = events.filter((e) => e.status === 'pending').length;

  const filteredEvents = searchWorkItem.trim()
    ? events.filter((e) => e.workItem.toLowerCase().includes(searchWorkItem.toLowerCase()))
    : events;

  const searchedWorkItemId = filteredEvents.length > 0 ? filteredEvents[0].workItem : null;
  const stateFlowHistory = searchedWorkItemId ? generateStateFlowHistory(searchedWorkItemId) : [];

  return (
    <section
      ref={viewRef}
      className="panel menu-panel history-view"
      style={availableHeight !== undefined ? { height: `${availableHeight}px` } : undefined}
    >

      <div className="menu-view-grid history-grid">
        <article className="menu-view-card history-stats-card">
          <h4>Run Summary</h4>
          <div className="history-stats" role="list" aria-label="Execution summary statistics">
            <div className="history-stat-item" role="listitem">
              <span className="history-stat-label">Completed</span>
              <span className="history-stat-value history-stat-completed">{completedCount}</span>
            </div>
            <div className="history-stat-item" role="listitem">
              <span className="history-stat-label">Failed</span>
              <span className="history-stat-value history-stat-failed">{failedCount}</span>
            </div>
            <div className="history-stat-item" role="listitem">
              <span className="history-stat-label">Pending</span>
              <span className="history-stat-value history-stat-pending">{pendingCount}</span>
            </div>
            <div className="history-stat-item" role="listitem">
              <span className="history-stat-label">Total</span>
              <span className="history-stat-value">{events.length}</span>
            </div>
          </div>
        </article>

        <article className="menu-view-card history-search-card">
          <h4>Search Feature</h4>
          <p className="menu-subtitle">Find execution history for a specific feature.</p>
          
          <div className="history-search-form">
            <label htmlFor="work-item-search" className="history-search-label">
              Feature ID
            </label>
            <input
              id="work-item-search"
              type="text"
              className="history-search-input"
              placeholder="e.g. WI-8448"
              value={searchWorkItem}
              onChange={(e) => setSearchWorkItem(e.target.value)}
              aria-label="Search for work item history"
            />
            
          </div>
        </article>
      </div>

      {searchWorkItem.trim() && stateFlowHistory.length > 0 ? (
        <div className="history-activities-grid history-activities-grid-fill">
          <div className="menu-view-card history-events-card">
            <h4>Recent Activity</h4>
            <div className="history-timeline history-timeline-scroll" role="list" aria-label="Recent execution events">
              {filteredEvents.map((event, index) => (
                <div
                  key={event.id}
                  className={`history-event ${getStatusClass(event.status)}`}
                  role="listitem"
                >
                  <div className="history-event-marker" aria-hidden="true">
                    <div className={`history-event-icon history-event-type-${event.type}`}>
                      {getEventIcon(event.type)}
                    </div>
                    {index < filteredEvents.length - 1 && <div className="history-event-line" />}
                  </div>

                  <div className="history-event-content">
                    <div className="history-event-header">
                      <span className="history-event-time">{event.timestamp}</span>
                      <span className="history-event-wi">{event.workItem}</span>
                      <span className="history-event-type">{getEventTypeLabel(event.type)}</span>
                    </div>

                    <p className="history-event-details">{event.details}</p>

                    <div className="history-event-footer">
                      <span className="history-event-duration">Duration: {event.duration}</span>
                      <span className={`history-event-badge history-event-badge-${event.status}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="menu-view-card history-state-flow-card">
            <h4>State Flow: {searchedWorkItemId}</h4>
            <p className="menu-subtitle">Feature lifecycle and state transitions.</p>
            <div className="history-state-flow-timeline history-timeline-scroll" role="list" aria-label="Feature state flow history">
              {stateFlowHistory.map((flow, index) => (
                <div key={flow.id} className="history-state-flow-item" role="listitem">
                  <div className="history-state-flow-marker" aria-hidden="true">
                    <div className="history-state-flow-dot" />
                    {index < stateFlowHistory.length - 1 && <div className="history-state-flow-connector" />}
                  </div>

                  <div className="history-state-flow-content">
                    <div className="history-state-flow-header">
                      <span className="history-state-flow-state">{flow.state}</span>
                      <span className="history-state-flow-time">{flow.timestamp}</span>
                    </div>
                    <p className="history-state-flow-description">{flow.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="menu-view-card history-events-card history-events-card-fill">
          <h4>Recent Activity</h4>
          <div className="history-timeline history-timeline-scroll" role="list" aria-label="Recent execution events">
            {filteredEvents.map((event, index) => (
              <div
                key={event.id}
                className={`history-event ${getStatusClass(event.status)}`}
                role="listitem"
              >
                <div className="history-event-marker" aria-hidden="true">
                  <div className={`history-event-icon history-event-type-${event.type}`}>
                    {getEventIcon(event.type)}
                  </div>
                  {index < filteredEvents.length - 1 && <div className="history-event-line" />}
                </div>

                <div className="history-event-content">
                  <div className="history-event-header">
                    <span className="history-event-time">{event.timestamp}</span>
                    <span className="history-event-wi">{event.workItem}</span>
                    <span className="history-event-type">{getEventTypeLabel(event.type)}</span>
                  </div>

                  <p className="history-event-details">{event.details}</p>

                  <div className="history-event-footer">
                    <span className="history-event-duration">Duration: {event.duration}</span>
                    <span className={`history-event-badge history-event-badge-${event.status}`}>
                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
