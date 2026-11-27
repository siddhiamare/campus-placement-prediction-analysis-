import React from 'react';
import { Compass, Globe, ExternalLink, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '3.5rem 1.5rem 2rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1320px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2.5rem',
        marginBottom: '3rem'
      }}>
        {/* Brand Col */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div className="logo-badge" style={{ padding: '0.25rem 0.4rem' }}>
              <Compass size={18} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.15rem' }}>Hire<span style={{ color: '#60a5fa' }}>Orbit</span></span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
            The definitive ecosystem for campus placements and off-campus tech careers. Master Aptitude, Core Technical subjects, HR rounds, and Topic-wise DSA while applying to top tech jobs.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <span className="badge badge-neutral" style={{ cursor: 'pointer' }}><Globe size={14} /> Global Community</span>
            <span className="badge badge-neutral" style={{ cursor: 'pointer' }}><ExternalLink size={14} /> Discord Server</span>
          </div>
        </div>

        {/* Preparation Links */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Placement Prep Hub
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('prep')}>Quantitative & Logical Aptitude</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('prep')}>OS, DBMS & SQL Cheat Sheets</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('prep')}>Computer Networks & System Design</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('prep')}>STAR Method HR Question Bank</li>
          </ul>
        </div>

        {/* Company Guides */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Company Exam Patterns
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('companies')}>Google & Microsoft Hiring Rounds</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('companies')}>Amazon 16 Leadership Principles</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('companies')}>TCS NQT (Ninja/Digital/Prime) OA Pattern</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('companies')}>Infosys & Service Giants Eligibility</li>
          </ul>
        </div>

        {/* DSA & Jobs */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Careers & DSA
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('dsa')}>Topic-Wise Striver Style DSA Sheet</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('jobs')}>Software Engineering (SDE-1) Openings</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('jobs')}>Graduate Internships (Summer/Winter 2026)</li>
            <li style={{ cursor: 'pointer' }} onClick={() => setActiveTab('jobs')}>My Applications Tracker</li>
          </ul>
        </div>
      </div>

      <div style={{
        maxWidth: '1320px',
        margin: '0 auto',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.82rem',
        color: 'var(--text-muted)'
      }}>
        <p>© 2026 HireOrbit Inc. Built for ambitious software engineers and campus graduates.</p>
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Security</span>
        </div>
      </div>
    </footer>
  );
};
