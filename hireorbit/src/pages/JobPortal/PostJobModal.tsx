import React, { useState } from 'react';
import { X, Building2, Plus, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { JobType, WorkMode, ExperienceLevel } from '../../types';

interface PostJobModalProps {
  onClose: () => void;
}

export const PostJobModal: React.FC<PostJobModalProps> = ({ onClose }) => {
  const { addJob } = useApp();

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [workMode, setWorkMode] = useState<WorkMode>('Hybrid');
  const [jobType, setJobType] = useState<JobType>('Full-time');
  const [experience, setExperience] = useState<ExperienceLevel>('Freshers / 0-1 yr');
  const [salary, setSalary] = useState('₹16 - ₹22 LPA');
  const [minSalary, setMinSalary] = useState(16);
  const [category, setCategory] = useState<'Software Engineering' | 'Frontend' | 'Backend' | 'Full Stack' | 'AI / ML' | 'Data & Analytics' | 'DevOps & Cloud'>('Software Engineering');
  const [skillsStr, setSkillsStr] = useState('React, Node.js, TypeScript, SQL');
  const [description, setDescription] = useState('');
  const [responsibilitiesStr, setResponsibilitiesStr] = useState('Build microservices\nCollaborate with frontend teams\nWrite unit tests');
  const [requirementsStr, setRequirementsStr] = useState('B.Tech in CSE / IT\nSolid grasp of Data Structures and Algorithms');
  const [perksStr, setPerksStr] = useState('Health Insurance, Remote flexibility, Annual Bonus');
  const [companyOverview, setCompanyOverview] = useState('');
  const [applyUrl, setApplyUrl] = useState('https://careers.google.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !company || !description) return;

    addJob({
      title,
      company,
      logo: '',
      location: location || 'Bengaluru, India',
      workMode,
      jobType,
      experience,
      salary,
      minSalary: Number(minSalary) || 12,
      deadline: '2026-10-30',
      category,
      skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean),
      description,
      responsibilities: responsibilitiesStr.split('\n').map(r => r.trim()).filter(Boolean),
      requirements: requirementsStr.split('\n').map(r => r.trim()).filter(Boolean),
      perks: perksStr.split(',').map(p => p.trim()).filter(Boolean),
      companyOverview: companyOverview || `${company} is a leading tech innovative organization.`,
      applyUrl: applyUrl || 'https://careers.google.com'
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="logo-badge" style={{ padding: '0.4rem' }}>
            <Building2 size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Post a Job / Campus Opening</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Share a new opportunity or campus drive with the HireOrbit network.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Role Title *</label>
              <input 
                type="text" 
                className="input-text" 
                placeholder="e.g. SDE-1 (Backend)" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Company Name *</label>
              <input 
                type="text" 
                className="input-text" 
                placeholder="e.g. Stripe, PhonePe" 
                value={company} 
                onChange={(e) => setCompany(e.target.value)} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
            <div className="input-group">
              <label className="input-label">Category</label>
              <select className="select-box" value={category} onChange={(e: any) => setCategory(e.target.value)}>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Full Stack">Full Stack</option>
                <option value="AI / ML">AI / ML</option>
                <option value="Data & Analytics">Data & Analytics</option>
                <option value="DevOps & Cloud">DevOps & Cloud</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Work Mode</label>
              <select className="select-box" value={workMode} onChange={(e: any) => setWorkMode(e.target.value)}>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Job Type</label>
              <select className="select-box" value={jobType} onChange={(e: any) => setJobType(e.target.value)}>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Experience</label>
              <select className="select-box" value={experience} onChange={(e: any) => setExperience(e.target.value)}>
                <option value="Freshers / 0-1 yr">Freshers / 0-1 yr</option>
                <option value="1-3 yrs">1-3 yrs</option>
                <option value="3-5 yrs">3-5 yrs</option>
                <option value="5+ yrs">5+ yrs</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Salary / CTC Text</label>
              <input 
                type="text" 
                className="input-text" 
                placeholder="e.g. ₹18 - ₹24 LPA" 
                value={salary} 
                onChange={(e) => setSalary(e.target.value)} 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Location</label>
              <input 
                type="text" 
                className="input-text" 
                placeholder="e.g. Bengaluru / Remote" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Official Application / Career Portal URL</label>
            <input 
              type="url" 
              className="input-text" 
              placeholder="e.g. https://careers.company.com/job/123" 
              value={applyUrl} 
              onChange={(e) => setApplyUrl(e.target.value)} 
            />
          </div>

          <div className="input-group">
            <label className="input-label">Skills (comma-separated)</label>
            <input 
              type="text" 
              className="input-text" 
              placeholder="e.g. React, TypeScript, Node.js, Redis" 
              value={skillsStr} 
              onChange={(e) => setSkillsStr(e.target.value)} 
            />
          </div>

          <div className="input-group">
            <label className="input-label">Job Summary & Description *</label>
            <textarea 
              className="textarea-box" 
              rows={3} 
              placeholder="Write a clear overview of the role, team, and high impact initiatives..." 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Key Responsibilities (One per line)</label>
              <textarea 
                className="textarea-box" 
                rows={3} 
                value={responsibilitiesStr} 
                onChange={(e) => setResponsibilitiesStr(e.target.value)} 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Candidate Requirements (One per line)</label>
              <textarea 
                className="textarea-box" 
                rows={3} 
                value={requirementsStr} 
                onChange={(e) => setRequirementsStr(e.target.value)} 
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', alignSelf: 'flex-end' }}>
            <Plus size={16} /> Publish Opening
          </button>
        </form>
      </div>
    </div>
  );
};
