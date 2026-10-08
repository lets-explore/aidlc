import { APP_NAME } from '../constants/branding';
import woceLogo from '../../woce-logo.png';

export type HomeMenu = 'adapt' | 'bug-fix' | 'build' | 'quick-build' | 'vibe' | 'constitution' | 'knowledge-graph' | 'usage' | 'history' | 'token-usage' | 'otlp-telemetry' | 'onboard' | 'configure' | 'git-configuration' | 'security' | 'settings' | 'help';

type MenuControlBarProps = {
  activeMenu: HomeMenu;
  domainName: string;
  onSelectMenu: (menu: HomeMenu) => void;
};

type MenuLogoProps = {
  menuKey: HomeMenu;
};

function MenuLogo({ menuKey }: MenuLogoProps) {
  if (menuKey === 'vibe') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 7.5h14M5 12h9M5 16.5h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="m16 13 3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (menuKey === 'quick-build') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M13.5 2.8 5.8 13h5.5l-.8 8.2L18.2 11h-5.5l.8-8.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (menuKey === 'build') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 12l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }

  if (menuKey === 'usage') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M5 18h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7 16V9m5 7V6m5 10v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'settings') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3v2m0 14v2M21 12h-2M5 12H3M18.4 5.6l-1.4 1.4M7 16.9l-1.4 1.4M18.4 18.4l-1.4-1.4M7 7l-1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
      </svg>
    );
  }

  if (menuKey === 'configure') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4.5" y="5" width="15" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 9h8M8 12h8M8 15h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'security') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2l8 4v6c0 6-8 7-8 7s-8-1-8-7V6l8-4Z" fill="rgba(93, 238, 173, 0.15)" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="10" y="11" width="4" height="5" rx="0.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M11 11V9c0-0.55 0.45-1 1-1s1 0.45 1 1v2Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="12" cy="14" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  if (menuKey === 'onboard') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4.5" y="5" width="15" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 10l1.7 1.7L12.8 8.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 15h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'history') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 6.5v5l3 1.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.4 7.2v3.2h3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (menuKey === 'knowledge-graph') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="6.5" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.5" cy="6.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="16.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.3 8.2 15.6 6.9M8.1 9.3 15.3 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'token-usage') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="4.5" y="6" width="15" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 12h8M8 9.5h5M8 14.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'otlp-telemetry') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 6v6l4 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (menuKey === 'constitution') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="5" y="5" width="14" height="14" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 9h8M8 12.5h6M8 16h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (menuKey === 'bug-fix') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M8.5 8.5 6 6m9.5 2.5L18 6M6 12H3m18 0h-3M7 16l-2 2m12-2 2 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9 9.5h6v5a3 3 0 0 1-6 0v-5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 7.5a2 2 0 0 1 4 0v2H10v-2Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 11.5v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="16.5" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 9.5c0-0.83 0.67-1.5 1.5-1.5s1.5 0.67 1.5 1.5c0 1-1.5 1.5-1.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="17" r="0.8" fill="currentColor" />
    </svg>
  );
}

export default function MenuControlBar({ activeMenu, domainName, onSelectMenu }: MenuControlBarProps) {
  const workflowItems: Array<{ key: HomeMenu; label: string }> = [
    { key: 'bug-fix', label: 'Bug Fix' },
    { key: 'quick-build', label: 'User Story Build' },
    { key: 'build', label: 'Feature Delivery' },
    { key: 'vibe', label: 'Vibe' }
  ];

  const primaryItems: Array<{ key: HomeMenu; label: string }> = [
    { key: 'constitution', label: 'Architecture' },
    { key: 'adapt', label: 'Brownfield Adaptation' },
    { key: 'knowledge-graph', label: 'Knowledge Graph' }
  ];

  const utilityItems: Array<{ key: HomeMenu; label: string }> = [
    { key: 'onboard', label: `${APP_NAME} Onboarding` },
    { key: 'configure', label: 'Agent Configuration' },
    { key: 'git-configuration', label: 'Git Configuration' },
    { key: 'security', label: 'Security' },
    { key: 'settings', label: 'App Settings' },
    { key: 'help', label: 'Help' }
  ];

  const reportingItems: Array<{ key: HomeMenu; label: string }> = [
    { key: 'history', label: 'Workflow History' },
    { key: 'token-usage', label: 'Token Usage' },
    { key: 'otlp-telemetry', label: 'OTLP Telemetry' }
  ];

  return (
    <nav className="home-menu-bar" aria-label="Home menu control bar">
      <div className="menu-brand-block">
        <img className="menu-brand-logo-image" src={woceLogo} alt={`${APP_NAME} logo for ${domainName}`} />
        {/* <span className="menu-brand-domain">{domainName}</span> */}
      </div>

      <div className="menu-group">
        <p className="menu-group-label">Workflow</p>
        {workflowItems.map((menuItem) => (
          <button
            key={menuItem.key}
            type="button"
            className={`menu-tab ${activeMenu === menuItem.key ? 'menu-tab-active' : ''}`}
            onClick={() => onSelectMenu(menuItem.key)}
          >
            <span className={`menu-logo-wrap menu-logo-${menuItem.key}`}>
              <MenuLogo menuKey={menuItem.key} />
            </span>
            <span className="menu-tab-label">{menuItem.label}</span>
          </button>
        ))}
      </div>

      <div className="menu-group">
        <p className="menu-group-label">Training</p>
        {primaryItems.map((menuItem) => (
          <button
            key={menuItem.key}
            type="button"
            className={`menu-tab ${activeMenu === menuItem.key ? 'menu-tab-active' : ''}`}
            onClick={() => onSelectMenu(menuItem.key)}
          >
            <span className={`menu-logo-wrap menu-logo-${menuItem.key}`}>
              <MenuLogo menuKey={menuItem.key} />
            </span>
            <span className="menu-tab-label">{menuItem.label}</span>
          </button>
        ))}
      </div>

      <div className="menu-group">
        <p className="menu-group-label">Reporting</p>
        {reportingItems.map((menuItem) => (
          <button
            key={menuItem.key}
            type="button"
            className={`menu-tab ${activeMenu === menuItem.key ? 'menu-tab-active' : ''}`}
            onClick={() => onSelectMenu(menuItem.key)}
          >
            <span className={`menu-logo-wrap menu-logo-${menuItem.key}`}>
              <MenuLogo menuKey={menuItem.key} />
            </span>
            <span className="menu-tab-label">{menuItem.label}</span>
          </button>
        ))}
      </div>

      <div className="menu-group">
        <p className="menu-group-label">System</p>
        {utilityItems.map((menuItem) => (
          <button
            key={menuItem.key}
            type="button"
            className={`menu-tab ${activeMenu === menuItem.key ? 'menu-tab-active' : ''}`}
            onClick={() => onSelectMenu(menuItem.key)}
          >
            <span className={`menu-logo-wrap menu-logo-${menuItem.key}`}>
              <MenuLogo menuKey={menuItem.key} />
            </span>
            <span className="menu-tab-label">{menuItem.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
