import React from 'react';
import { 
  X, 
  Building2, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  BookOpen, 
  GraduationCap, 
  Award,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { CompanyHiringGuide } from '../../types';

interface CompanyDetailModalProps {
  company: CompanyHiringGuide | null;
  onClose: () => void;
}

export const CompanyDetailModal: React.FC<CompanyDetailModalProps> = ({ company, onClose }) => {
  if (!company) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            width: '64px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.6rem',
            fontWeight: 800,
            color: '#60a5fa',
            flexShrink: 0
          }}>
            {company.name.charAt(0)}
          </div>

          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-amber">{company.tier}</span>
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {company.name} Hiring Process & Exam Pattern
            </h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              HQ: {company.headquarters} • Typical CTC: <strong style={{ color: '#34d399' }}>{company.avgPackage}</strong>
            </div>
          </div>
        </div>

        {/* Eligibility Criteria Box */}
        <div style={{
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#60a5fa', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <GraduationCap size={17} /> Eligibility & Academic Cutoffs
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem', fontSize: '0.85rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>CGPA / Percentage Cutoff:</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.1rem' }}>{company.eligibility.cgpaCutoff}</div>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Backlog Policy:</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.1rem' }}>{company.eligibility.backlogPolicy}</div>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Educational Gap:</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.1rem' }}>{company.eligibility.gapAllowed}</div>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Eligible Branches:</span>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '0.1rem' }}>{company.eligibility.branches.join(', ')}</div>
            </div>
          </div>
        </div>

        {/* Online Assessment (OA) Pattern & Marking Scheme */}
        <div style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={17} /> Online Assessment (OA) Pattern
            </h3>
            <span className="badge badge-green">Duration: {company.oaPattern.totalDuration}</span>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Platform: <strong style={{ color: 'var(--text-main)' }}>{company.oaPattern.platform}</strong> | Negative Marking: <strong style={{ color: company.oaPattern.negativeMarking ? '#f87171' : '#34d399' }}>{company.oaPattern.negativeMarking ? 'Yes (0.25 penalty)' : 'No Negative Marking'}</strong>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {company.oaPattern.sections.map((sec, idx) => (
              <div key={idx} style={{
                background: 'var(--bg-surface)',
                padding: '0.65rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.85rem'
              }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{sec.name} ({sec.questions} Qs)</span>
                <span style={{ color: 'var(--text-muted)' }}>{sec.markingScheme}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Round by Round Breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Selection Rounds Breakdown ({company.rounds.length} Rounds)
          </h3>

          {company.rounds.map((round) => (
            <div key={round.roundNumber} style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-blue">Round {round.roundNumber}</span>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>{round.title}</h4>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⏱ {round.duration}</span>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{round.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {round.syllabus.map((s, i) => (
                  <span key={i} className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>{s}</span>
                ))}
              </div>

              <div style={{ fontSize: '0.82rem', color: '#fbbf24', background: 'rgba(245, 158, 11, 0.08)', padding: '0.4rem 0.6rem', borderRadius: 'var(--radius-sm)', marginTop: '0.3rem' }}>
                💡 <strong>Pro Tip:</strong> {round.tips}
              </div>
            </div>
          ))}
        </div>

        {/* Previous Year Questions */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            Previous Year Questions (PYQs) & Key Topics
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {company.previousYearQuestions.map((pyq, idx) => (
              <div key={idx} style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.85rem'
              }}>
                <div>
                  <span style={{ color: '#60a5fa', fontWeight: 600, marginRight: '0.5rem' }}>[{pyq.topic}]</span>
                  <span>{pyq.question}</span>
                </div>
                <span className={`badge ${pyq.difficulty === 'Easy' ? 'badge-green' : pyq.difficulty === 'Medium' ? 'badge-amber' : 'badge-red'}`} style={{ fontSize: '0.7rem' }}>
                  {pyq.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Prep Tips */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
          border: '1px solid rgba(59, 130, 246, 0.25)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem'
        }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#60a5fa', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={16} /> Placement Preparation Strategy for {company.name}
          </h4>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {company.prepTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
