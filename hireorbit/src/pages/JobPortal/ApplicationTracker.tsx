import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  Building2, 
  FileText, 
  Trash2, 
  Sparkles,
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus } from '../../types';

interface ApplicationTrackerProps {
  onSelectJob: (jobId: string) => void;
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({ onSelectJob }) => {
  const { applications, jobs, updateApplicationStatus, deleteApplication, resetAllUserData } = useApp();

  const statuses: ApplicationStatus[] = ['Applied', 'Screening', 'Interview', 'Offered', 'Rejected'];

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'Applied': return <span className="badge badge-blue">Applied</span>;
      case 'Screening': return <span className="badge badge-amber">Screening / OA</span>;
      case 'Interview': return <span className="badge badge-cyan">Interview Round</span>;
      case 'Offered': return <span className="badge badge-green">🎉 Offer Received</span>;
      case 'Rejected': return <span className="badge badge-red">Rejected</span>;
      default: return <span className="badge badge-neutral">{status}</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Metrics Row & Clear Action */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '1rem'
      }}>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{applications.length}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Tracked</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#60a5fa' }}>
            {applications.filter(a => a.status === 'Applied').length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Under Review</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#22d3ee' }}>
            {applications.filter(a => a.status === 'Interview' || a.status === 'Screening').length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>In Progress</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#34d399' }}>
            {applications.filter(a => a.status === 'Offered').length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Offers</div>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
          <Building2 size={40} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>No applications yet</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
            You haven't applied to any roles yet. Explore the <strong>All Openings</strong> tab, select any job, and click <strong>"Easy Apply"</strong> to track your interviews here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Managing <strong>{applications.length}</strong> active job application{applications.length > 1 ? 's' : ''}
            </span>
            <button 
              className="btn btn-outline btn-sm"
              onClick={resetAllUserData}
              style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}
              title="Clear all application and test data"
            >
              <RotateCcw size={13} />
              <span>Clear All Data</span>
            </button>
          </div>

          {applications.map((app) => {
            const job = jobs.find(j => j.id === app.jobId);
            if (!job) return null;

            return (
              <div key={app.id} className="card" style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 280px' }}>
                  <div style={{
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    color: '#60a5fa'
                  }}>
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h4 
                      style={{ fontSize: '1.05rem', fontWeight: 700, cursor: 'pointer', color: 'var(--text-main)' }}
                      onClick={() => onSelectJob(job.id)}
                    >
                      {job.title}
                    </h4>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ color: '#60a5fa', fontWeight: 600 }}>{job.company}</span>
                      <span>•</span>
                      <span>Applied: {app.appliedDate}</span>
                      <span>•</span>
                      <span>{job.salary}</span>
                      {app.resumeUrl && (
                        <>
                          <span>•</span>
                          <a
                            href={app.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#34d399', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                          >
                            <FileText size={13} /> {app.resumeFileName || 'Resume'}
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pipeline Status Selector & Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status</label>
                    <select 
                      className="select-box" 
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                      value={app.status}
                      onChange={(e) => updateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                    >
                      {statuses.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    {getStatusBadge(app.status)}
                  </div>

                  <button 
                    className="btn btn-outline btn-sm"
                    onClick={() => onSelectJob(job.id)}
                    title="View Job Details"
                  >
                    <ExternalLink size={14} />
                    <span>View</span>
                  </button>

                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => deleteApplication(app.id)}
                    title="Remove Application"
                    style={{ color: '#f87171', padding: '0.4rem 0.55rem' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
