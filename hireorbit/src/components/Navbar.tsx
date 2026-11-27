import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Building2, 
  Code2, 
  Compass, 
  Bookmark, 
  Sun, 
  Moon,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { applications, solvedProblemIds, theme, toggleTheme } = useApp();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <div 
          className="logo-link" 
          onClick={() => setActiveTab('home')}
          style={{ cursor: 'pointer' }}
        >
          <div className="logo-badge">
            <Compass size={22} />
          </div>
          <div>
            <span style={{ fontWeight: 800 }}>Hire</span>
            <span style={{ color: '#60a5fa', fontWeight: 800 }}>Orbit</span>
            <span style={{ 
              fontSize: '0.68rem', 
              display: 'block', 
              color: 'var(--text-muted)', 
              letterSpacing: '0.04em', 
              textTransform: 'uppercase', 
              marginTop: '-3px' 
            }}>
              Prep & Placement Hub
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav>
          <ul className="nav-links">
            <li 
              className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <Compass size={17} />
              <span>Overview</span>
            </li>

            <li 
              className={`nav-item ${activeTab === 'jobs' ? 'active' : ''}`}
              onClick={() => setActiveTab('jobs')}
            >
              <Briefcase size={17} />
              <span>Job Portal</span>
              {applications.length > 0 && (
                <span className="badge badge-blue" style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem' }}>
                  {applications.length}
                </span>
              )}
            </li>

            <li 
              className={`nav-item ${activeTab === 'prep' ? 'active' : ''}`}
              onClick={() => setActiveTab('prep')}
            >
              <GraduationCap size={17} />
              <span>Prep Hub</span>
            </li>

            <li 
              className={`nav-item ${activeTab === 'companies' ? 'active' : ''}`}
              onClick={() => setActiveTab('companies')}
            >
              <Building2 size={17} />
              <span>Company Guides</span>
            </li>

            <li 
              className={`nav-item ${activeTab === 'dsa' ? 'active' : ''}`}
              onClick={() => setActiveTab('dsa')}
            >
              <Code2 size={17} />
              <span>Topic DSA Sheet</span>
              {solvedProblemIds.length > 0 && (
                <span className="badge badge-green" style={{ padding: '0.1rem 0.45rem', fontSize: '0.7rem' }}>
                  {solvedProblemIds.length} Solved
                </span>
              )}
            </li>
          </ul>
        </nav>

        {/* Right Actions: Applications + Dark/Light Mode Toggle */}
        <div className="nav-actions">
          {/* Applications Button */}
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setActiveTab('jobs')}
            title="View your active job applications"
          >
            <Bookmark size={15} />
            <span>Applications ({applications.length})</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            className="btn btn-outline btn-sm"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Bright / Light Mode' : 'Switch to Dark Mode'}
            style={{
              padding: '0.45rem 0.65rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface-elevated)',
              color: theme === 'dark' ? '#fbbf24' : '#2563eb'
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun size={16} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>Light</span>
              </>
            ) : (
              <>
                <Moon size={16} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
