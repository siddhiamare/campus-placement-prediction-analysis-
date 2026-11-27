import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Check, 
  X, 
  Layers, 
  ArrowRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ResumeATSChecker: React.FC = () => {
  const { jobs } = useApp();

  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzed, setIsAnalyzed] = useState(false);

  const sampleResume = `Software Engineer with expertise in React, TypeScript, Node.js, and REST APIs. Built scalable frontend applications with Redux Toolkit and optimized Core Web Vitals. Experienced with PostgreSQL database indexing, Docker containerization, Git, and automated CI/CD pipelines. Solved 350+ Data Structures and Algorithms problems on LeetCode.`;

  const handleSelectJobSample = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      setJdText(`${job.title} at ${job.company}\nRequirements & Skills: ${job.skills.join(', ')}\n${job.description}\nResponsibilities: ${job.responsibilities.join(' ')}\nRequirements: ${job.requirements.join(' ')}`);
    }
  };

  const commonKeywords = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Java', 'C++', 'Golang',
    'PostgreSQL', 'MongoDB', 'Redis', 'SQL', 'Kafka', 'Docker', 'Kubernetes', 'AWS',
    'REST', 'GraphQL', 'Data Structures', 'Algorithms', 'System Design', 'CI/CD',
    'Git', 'Next.js', 'Microservices', 'Unit Testing', 'Jest', 'Redux'
  ];

  // Extract skills found in JD
  const jdKeywords = commonKeywords.filter(k => 
    new RegExp(`\\b${k.replace('+', '\\+')}\\b`, 'i').test(jdText)
  );

  const matchedSkills = jdKeywords.filter(k => 
    new RegExp(`\\b${k.replace('+', '\\+')}\\b`, 'i').test(resumeText)
  );

  const missingSkills = jdKeywords.filter(k => 
    !new RegExp(`\\b${k.replace('+', '\\+')}\\b`, 'i').test(resumeText)
  );

  const matchPercentage = jdKeywords.length > 0 
    ? Math.round((matchedSkills.length / jdKeywords.length) * 100)
    : (resumeText.trim() ? 75 : 0);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    setIsAnalyzed(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Banner */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #182238 0%, #111827 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span className="badge badge-blue">
            <Sparkles size={14} /> ATS Resume Matcher & Keyword Optimizer
          </span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Test Your Resume Against Real Job Descriptions
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
          Applicant Tracking Systems (ATS) screen candidate resumes for exact keywords before a recruiter ever reviews them. Paste your resume text and target Job Description below to identify missing keywords and formatting improvements.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Resume Input */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="input-label" style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)' }}>
              1. Your Resume Text / Summary *
            </label>
            <button
              type="button"
              style={{ background: 'transparent', border: 'none', color: '#60a5fa', fontSize: '0.78rem', cursor: 'pointer' }}
              onClick={() => setResumeText(sampleResume)}
            >
              Paste Sample Resume
            </button>
          </div>
          <textarea
            className="textarea-box"
            rows={9}
            placeholder="Paste the text from your resume (Skills, Experience, Projects, Education, LeetCode rankings)..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            required
            style={{ fontSize: '0.85rem', lineHeight: 1.5 }}
          />
        </div>

        {/* Job Description Input */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="input-label" style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)' }}>
              2. Target Job Description (JD) *
            </label>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or pick a role below:</span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {jobs.slice(0, 3).map(j => (
              <button
                key={j.id}
                type="button"
                className="badge badge-neutral"
                style={{ cursor: 'pointer', fontSize: '0.75rem', border: '1px solid var(--border-subtle)' }}
                onClick={() => handleSelectJobSample(j.id)}
              >
                + {j.company} ({j.category})
              </button>
            ))}
          </div>

          <textarea
            className="textarea-box"
            rows={7}
            placeholder="Paste target Job Description, required tech stack, and responsibilities..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            style={{ fontSize: '0.85rem', lineHeight: 1.5 }}
          />

          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end', marginTop: '0.25rem' }}>
            <Sparkles size={16} />
            <span>Analyze ATS Match Score</span>
          </button>
        </div>
      </form>

      {/* Analysis Results */}
      {isAnalyzed && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Score Matrix Card */}
          <div className="card" style={{
            background: 'var(--bg-surface-elevated)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: matchPercentage >= 70 ? 'rgba(16, 185, 129, 0.15)' : matchPercentage >= 50 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                border: `3px solid ${matchPercentage >= 70 ? '#10b981' : matchPercentage >= 50 ? '#f59e0b' : '#ef4444'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem',
                fontWeight: 800,
                color: matchPercentage >= 70 ? '#34d399' : matchPercentage >= 50 ? '#fbbf24' : '#f87171'
              }}>
                {matchPercentage}%
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                  {matchPercentage >= 70 ? 'High ATS Compatibility 🎉' : matchPercentage >= 50 ? 'Moderate Match (Needs Optimization)' : 'Low Keyword Match'}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {matchPercentage >= 70 
                    ? 'Your resume incorporates the majority of critical keywords required for this engineering profile.' 
                    : 'Adding missing technical keywords and quantifying project impact will significantly improve shortlisting rates.'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>{matchedSkills.length}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Matched Skills</div>
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f87171' }}>{missingSkills.length}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Missing Keywords</div>
              </div>
            </div>
          </div>

          {/* Matched vs Missing Skills breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Matched */}
            <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
              <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                <CheckCircle2 size={17} /> Matched Keywords Found in Your Resume ({matchedSkills.length})
              </h4>
              {matchedSkills.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {matchedSkills.map(s => (
                    <span key={s} className="badge badge-green" style={{ fontSize: '0.8rem' }}>✓ {s}</span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No direct tech keyword overlap detected yet.</p>
              )}
            </div>

            {/* Missing */}
            <div className="card" style={{ borderLeft: '4px solid #ef4444' }}>
              <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                <AlertTriangle size={17} /> Missing Keywords in Job Description ({missingSkills.length})
              </h4>
              {missingSkills.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {missingSkills.map(s => (
                    <span key={s} className="badge badge-red" style={{ fontSize: '0.8rem' }}>+ {s}</span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: '#34d399' }}>Excellent! All critical JD keywords are represented.</p>
              )}
            </div>
          </div>

          {/* ATS Best Practices Checklist */}
          <div className="card">
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#60a5fa', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={18} /> ATS Formatting & Content Checklist
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={16} color="#34d399" /> Single-column layout (avoid tables or complex text boxes)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={16} color="#34d399" /> Quantified impact bullets (Google X-Y-Z formula)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={16} color="#34d399" /> Standard section headers (Education, Experience, Projects, Skills)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={16} color="#34d399" /> PDF format with standard UTF-8 readable text
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
