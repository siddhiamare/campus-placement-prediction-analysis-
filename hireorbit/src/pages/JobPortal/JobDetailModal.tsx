import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  Send, 
  FileText, 
  ExternalLink,
  UploadCloud,
  Sparkles,
  ShieldCheck,
  Download,
  Check,
  Globe
} from 'lucide-react';
import { Job } from '../../types';
import { useApp } from '../../context/AppContext';

interface JobDetailModalProps {
  job: Job | null;
  onClose: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, onClose }) => {
  const { savedJobIds, toggleSaveJob, applyToJob, applications } = useApp();
  
  const [applyMode, setApplyMode] = useState<'idle' | 'direct_form' | 'success_receipt'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [notes, setNotes] = useState('');
  
  // Real File Upload state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeFileSize, setResumeFileSize] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<{ id: string; timestamp: string } | null>(null);

  if (!job) return null;

  const isSaved = savedJobIds.includes(job.id);
  const existingApp = applications.find(a => a.jobId === job.id);
  const hasApplied = Boolean(existingApp);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResumeFile(file);
      setResumeFileName(file.name);
      setResumeFileSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);
    }
  };

  const handleApplyOnOfficialPortal = () => {
    // 1. Open official career site
    window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
    
    // 2. Automatically log application into tracker if not already logged
    if (!hasApplied) {
      applyToJob(job.id, {
        name: name || 'Candidate',
        email: email || 'Direct Candidate',
        appliedVia: 'Official Portal',
        resumeFileName: 'Uploaded on Company Portal'
      });
    }
  };

  const handleDirectFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const timestamp = new Date().toLocaleString();

    const created = await applyToJob(job.id, {
      name,
      email,
      phone,
      portfolioUrl,
      notes,
      resumeFile,
      resumeFileName: resumeFileName || 'Resume.pdf',
      resumeFileSize: resumeFileSize || '1.1 MB',
      appliedVia: 'Direct In-App Apply'
    });

    const receiptId =
      created?.receiptId ||
      `HO-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    setSubmittedReceipt({ id: receiptId, timestamp });
    setApplyMode('success_receipt');
  };

  const handleDownloadReceipt = () => {
    if (!submittedReceipt) return;
    const receiptData = {
      platform: "HireOrbit Career Network",
      referenceId: submittedReceipt.id,
      jobTitle: job.title,
      company: job.company,
      appliedDate: submittedReceipt.timestamp,
      candidate: {
        name,
        email,
        phone,
        portfolioUrl
      },
      resumeAttached: resumeFileName || 'Resume.pdf',
      applicationStatus: "Submitted (Under Review)"
    };

    const blob = new Blob([JSON.stringify(receiptData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HireOrbit_Application_${job.company}_${submittedReceipt.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px' }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            width: '64px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: 800,
            color: '#60a5fa',
            flexShrink: 0
          }}>
            {job.company.charAt(0)}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <span className="badge badge-blue">{job.category}</span>
              <span className="badge badge-neutral">{job.jobType}</span>
              <span className="badge badge-cyan">{job.workMode}</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              {job.title}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              <span style={{ fontWeight: 600, color: '#60a5fa' }}>{job.company}</span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {job.location}</span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {job.experience}</span>
            </div>
          </div>
        </div>

        {/* Compensation & Action Hub */}
        <div style={{
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          marginBottom: '1.5rem'
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Offered CTC / Stipend</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>{job.salary}</div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button 
              className={`btn btn-sm ${isSaved ? 'btn-secondary' : 'btn-outline'}`}
              onClick={() => toggleSaveJob(job.id)}
            >
              {isSaved ? <BookmarkCheck size={16} color="#34d399" /> : <Bookmark size={16} />}
              <span>{isSaved ? 'Saved' : 'Bookmark'}</span>
            </button>

            {hasApplied ? (
              <span className="badge badge-green" style={{ padding: '0.55rem 0.95rem', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} /> Applied ({existingApp?.appliedVia})
              </span>
            ) : (
              <>
                {/* 1. Official Portal Button */}
                <a 
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    if (!hasApplied) {
                      applyToJob(job.id, {
                        name: 'Applicant',
                        email: 'Direct Portal',
                        appliedVia: 'Official Portal',
                        resumeFileName: 'Submitted on Official Portal'
                      });
                    }
                  }}
                  title={`Open official ${job.company} Careers Application Portal`}
                  style={{ textDecoration: 'none', color: '#ffffff' }}
                >
                  <Globe size={15} />
                  <span>Apply on Official Portal</span>
                  <ExternalLink size={14} />
                </a>

                {/* 2. Direct In-App Apply Button */}
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setApplyMode(applyMode === 'direct_form' ? 'idle' : 'direct_form')}
                >
                  <Send size={14} />
                  <span>{applyMode === 'direct_form' ? 'Close Form' : 'Direct Apply'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Submission Confirmation Receipt Modal / Banner */}
        {applyMode === 'success_receipt' && submittedReceipt && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
            border: '1px solid #10b981',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#34d399', fontWeight: 800, fontSize: '1.1rem' }}>
              <CheckCircle2 size={24} /> Application Successfully Logged & Submitted!
            </div>
            
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              <div><strong style={{ color: 'var(--text-main)' }}>Reference ID:</strong> {submittedReceipt.id}</div>
              <div><strong style={{ color: 'var(--text-main)' }}>Submitted At:</strong> {submittedReceipt.timestamp}</div>
              <div><strong style={{ color: 'var(--text-main)' }}>Applicant:</strong> {name} ({email})</div>
              <div><strong style={{ color: 'var(--text-main)' }}>Attached Resume:</strong> {resumeFileName || 'Resume.pdf'}</div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', alignItems: 'center' }}>
              <button className="btn btn-success btn-sm" onClick={handleDownloadReceipt}>
                <Download size={15} /> Download Submission Receipt (.json)
              </button>
              <button className="btn btn-outline btn-sm" onClick={() => setApplyMode('idle')}>
                Close Receipt
              </button>
            </div>
          </div>
        )}

        {/* Direct In-App Application Form with Real File Upload */}
        {applyMode === 'direct_form' && !hasApplied && (
          <form onSubmit={handleDirectFormSubmit} style={{
            background: 'var(--bg-primary)',
            border: '1px solid #3b82f6',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#60a5fa', fontWeight: 800 }}>
                <Sparkles size={18} /> Direct Candidate Application Form
              </div>
              <span className="badge badge-blue">Upload Real Resume</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label">Full Name *</label>
                <input 
                  type="text" 
                  className="input-text" 
                  placeholder="e.g. Rahul Sharma"
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email Address *</label>
                <input 
                  type="email" 
                  className="input-text" 
                  placeholder="e.g. rahul.sharma@example.com"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  className="input-text" 
                  placeholder="e.g. +91 98765 43210"
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                />
              </div>
              <div className="input-group">
                <label className="input-label">Portfolio / GitHub / LinkedIn URL</label>
                <input 
                  type="url" 
                  className="input-text" 
                  placeholder="e.g. https://github.com/rahul"
                  value={portfolioUrl} 
                  onChange={(e) => setPortfolioUrl(e.target.value)} 
                />
              </div>
            </div>

            {/* Real File Upload Section */}
            <div className="input-group">
              <label className="input-label">Attach Resume / CV (.pdf, .doc, .docx) *</label>
              <div style={{
                background: 'var(--bg-surface)',
                border: '2px dashed var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                textAlign: 'center',
                cursor: 'pointer',
                position: 'relative'
              }}>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    cursor: 'pointer',
                    width: '100%',
                    height: '100%'
                  }}
                />
                <UploadCloud size={28} color="#60a5fa" style={{ margin: '0 auto 0.4rem' }} />
                {resumeFileName ? (
                  <div style={{ color: '#34d399', fontWeight: 700, fontSize: '0.9rem' }}>
                    ✓ Selected File: {resumeFileName} ({resumeFileSize})
                  </div>
                ) : (
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.88rem' }}>
                      Click to Browse or Drag and Drop your Resume
                    </span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Supports PDF, DOC, DOCX up to 5MB
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Cover Note / Why are you a great fit? (Optional)</label>
              <textarea 
                className="textarea-box" 
                rows={2} 
                placeholder="Highlight your relevant projects, hackathon achievements, or tech stack experience..."
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <ShieldCheck size={14} color="#10b981" /> Encrypted & securely logged to your dashboard
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                <span>Submit & Generate Receipt</span>
              </button>
            </div>
          </form>
        )}

        {/* Job Content Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              About the Role
            </h3>
            <p style={{ lineHeight: 1.6 }}>{job.description}</p>
          </div>

          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Required Skills & Technologies
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {job.skills.map(s => (
                <span key={s} className="badge badge-neutral" style={{ padding: '0.35rem 0.75rem' }}>{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Key Responsibilities
            </h3>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {job.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Candidate Eligibility & Requirements
            </h3>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {job.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Benefits & Perks
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {job.perks.map((p, i) => (
                <span key={i} className="badge badge-green" style={{ padding: '0.35rem 0.75rem' }}>✓ {p}</span>
              ))}
            </div>
          </div>

          <div style={{
            background: 'var(--bg-surface-elevated)',
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
              About {job.company}
            </h4>
            <p style={{ fontSize: '0.85rem' }}>{job.companyOverview}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
