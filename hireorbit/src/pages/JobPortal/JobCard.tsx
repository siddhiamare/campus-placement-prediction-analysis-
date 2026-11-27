import React from 'react';
import { 
  MapPin, 
  Clock, 
  Briefcase, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles 
} from 'lucide-react';
import { Job } from '../../types';
import { useApp } from '../../context/AppContext';

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  const { savedJobIds, toggleSaveJob, applications } = useApp();

  const isSaved = savedJobIds.includes(job.id);
  const hasApplied = applications.some(a => a.jobId === job.id);

  return (
    <div 
      className="card" 
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        position: 'relative'
      }}
      onClick={onClick}
    >
      <div>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
            <div style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              width: '42px',
              height: '42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: '#60a5fa',
              flexShrink: 0
            }}>
              {job.company.charAt(0)}
            </div>

            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.15rem' }}>
                {job.title}
              </h3>
              <div style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.85rem' }}>
                {job.company}
              </div>
            </div>
          </div>

          <button 
            style={{
              background: 'transparent',
              border: 'none',
              color: isSaved ? '#34d399' : 'var(--text-muted)',
              cursor: 'pointer',
              padding: '0.3rem'
            }}
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveJob(job.id);
            }}
            title={isSaved ? "Saved" : "Save Job"}
          >
            {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        </div>

        {/* Salary & Meta Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
          <span className="badge badge-green">{job.salary}</span>
          <span className="badge badge-blue">{job.category}</span>
          <span className="badge badge-neutral">{job.workMode}</span>
          <span className="badge badge-neutral">{job.experience}</span>
        </div>

        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: '1rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {job.description}
        </p>

        {/* Skills preview */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
          {job.skills.slice(0, 4).map(skill => (
            <span key={skill} style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.15rem 0.5rem',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)'
            }}>
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
              +{job.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Footer info & CTA */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '0.85rem',
        borderTop: '1px solid var(--border-subtle)',
        fontSize: '0.82rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <MapPin size={13} />
          <span>{job.location}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {hasApplied ? (
            <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
              <CheckCircle2 size={12} /> Applied
            </span>
          ) : (
            <span style={{ color: '#60a5fa', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              Details <ChevronRight size={14} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
