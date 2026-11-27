import React, { useState, useMemo } from 'react';
import { 
  Briefcase, 
  Search, 
  Filter, 
  MapPin, 
  Plus, 
  Bookmark, 
  CheckCircle2, 
  SlidersHorizontal,
  Layers,
  Sparkles,
  Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Job, WorkMode, ExperienceLevel } from '../../types';
import { JobCard } from './JobCard';
import { JobDetailModal } from './JobDetailModal';
import { PostJobModal } from './PostJobModal';
import { ApplicationTracker } from './ApplicationTracker';

export const JobPortal: React.FC = () => {
  const { jobs, savedJobIds, applications, loadLiveJobs, isLoadingLiveJobs } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'all' | 'tracker' | 'saved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>('All');
  const [selectedExp, setSelectedExp] = useState<string>('All');
  const [minSalaryFilter, setMinSalaryFilter] = useState<number>(0);

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);

  const categories = ['All', 'Software Engineering', 'Frontend', 'Backend', 'Full Stack', 'AI / ML', 'Data & Analytics', 'DevOps & Cloud'];
  const workModes = ['All', 'Remote', 'Hybrid', 'On-site'];
  const expLevels = ['All', 'Freshers / 0-1 yr', '1-3 yrs', '3-5 yrs'];

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Tab filter
      if (activeSubTab === 'saved' && !savedJobIds.includes(job.id)) return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.company.toLowerCase().includes(q);
        const matchesSkills = job.skills.some(s => s.toLowerCase().includes(q));
        const matchesLoc = job.location.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCompany && !matchesSkills && !matchesLoc) return false;
      }

      // Category
      if (selectedCategory !== 'All' && job.category !== selectedCategory) return false;

      // Work Mode
      if (selectedWorkMode !== 'All' && job.workMode !== selectedWorkMode) return false;

      // Exp
      if (selectedExp !== 'All' && job.experience !== selectedExp) return false;

      // Min Salary
      if (minSalaryFilter > 0 && job.minSalary < minSalaryFilter) return false;

      return true;
    });
  }, [jobs, activeSubTab, savedJobIds, searchQuery, selectedCategory, selectedWorkMode, selectedExp, minSalaryFilter]);

  const handleSelectJobById = (jobId: string) => {
    const found = jobs.find(j => j.id === jobId);
    if (found) setSelectedJob(found);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Banner */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1.25rem',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1.5rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <div className="logo-badge" style={{ padding: '0.3rem 0.4rem' }}>
              <Briefcase size={16} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Tech Job Portal</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Discover top-tier tech roles, campus off-campus drives, and track your application pipeline.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary"
            onClick={loadLiveJobs}
            disabled={isLoadingLiveJobs}
            title="Fetch real-time live job postings from public tech job feeds"
          >
            <Sparkles size={16} color="#60a5fa" />
            <span>{isLoadingLiveJobs ? 'Fetching Live Feeds...' : 'Fetch Live Tech Feed'}</span>
          </button>

          <button 
            className="btn btn-primary"
            onClick={() => setIsPostJobOpen(true)}
          >
            <Plus size={16} />
            <span>Post an Opportunity</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
        <button
          className={`btn btn-sm ${activeSubTab === 'all' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveSubTab('all')}
        >
          <Briefcase size={14} />
          <span>All Openings ({jobs.length})</span>
        </button>

        <button
          className={`btn btn-sm ${activeSubTab === 'tracker' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveSubTab('tracker')}
        >
          <CheckCircle2 size={14} />
          <span>Application Tracker ({applications.length})</span>
        </button>

        <button
          className={`btn btn-sm ${activeSubTab === 'saved' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveSubTab('saved')}
        >
          <Bookmark size={14} />
          <span>Saved Jobs ({savedJobIds.length})</span>
        </button>
      </div>

      {/* Render Application Tracker Board if tab is 'tracker' */}
      {activeSubTab === 'tracker' ? (
        <ApplicationTracker onSelectJob={handleSelectJobById} />
      ) : (
        /* Render Search, Filter & Job Listings */
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem', alignItems: 'flex-start' }}>
          {/* Filter Sidebar */}
          <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Filter size={16} /> Filters
              </h3>
              {(selectedCategory !== 'All' || selectedWorkMode !== 'All' || selectedExp !== 'All' || minSalaryFilter > 0 || searchQuery) && (
                <button 
                  style={{ background: 'transparent', border: 'none', color: '#60a5fa', fontSize: '0.8rem', cursor: 'pointer' }}
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedWorkMode('All');
                    setSelectedExp('All');
                    setMinSalaryFilter(0);
                    setSearchQuery('');
                  }}
                >
                  Reset
                </button>
              )}
            </div>

            {/* Role Category */}
            <div className="input-group">
              <label className="input-label">Role Category</label>
              <select className="select-box" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Work Mode */}
            <div className="input-group">
              <label className="input-label">Work Mode</label>
              <select className="select-box" value={selectedWorkMode} onChange={(e) => setSelectedWorkMode(e.target.value)}>
                {workModes.map(w => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>

            {/* Experience Level */}
            <div className="input-group">
              <label className="input-label">Experience Level</label>
              <select className="select-box" value={selectedExp} onChange={(e) => setSelectedExp(e.target.value)}>
                {expLevels.map(exp => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>

            {/* Min Package Range */}
            <div className="input-group">
              <label className="input-label">Min CTC: {minSalaryFilter > 0 ? `₹${minSalaryFilter} LPA+` : 'Any'}</label>
              <input 
                type="range" 
                min="0" 
                max="45" 
                step="5" 
                value={minSalaryFilter} 
                onChange={(e) => setMinSalaryFilter(Number(e.target.value))}
                style={{ accentColor: '#2563eb', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>₹0</span>
                <span>₹20L</span>
                <span>₹45L+</span>
              </div>
            </div>
          </aside>

          {/* Job List Main Container */}
          <main style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Search Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '0.5rem 1rem',
              gap: '0.75rem'
            }}>
              <Search size={18} color="var(--text-muted)" />
              <input 
                type="text" 
                placeholder="Search by role title, company, skills (e.g. React, Golang), or location..."
                className="input-text"
                style={{ border: 'none', background: 'transparent', padding: '0.4rem 0' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  onClick={() => setSearchQuery('')}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Results Count Info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span>Showing <strong>{filteredJobs.length}</strong> matching openings</span>
              {activeSubTab === 'saved' && <span className="badge badge-amber">Filtered by Bookmarks</span>}
            </div>

            {/* Job Cards Grid */}
            {filteredJobs.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
                <Building2 size={40} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>No openings found matching your criteria</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Try resetting your filters or expanding your search query to see more jobs.
                </p>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedWorkMode('All');
                    setSelectedExp('All');
                    setMinSalaryFilter(0);
                    setSearchQuery('');
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '1.25rem'
              }}>
                {filteredJobs.map(job => (
                  <JobCard 
                    key={job.id} 
                    job={job} 
                    onClick={() => setSelectedJob(job)} 
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      )}

      {/* Job Details Modal */}
      {selectedJob && (
        <JobDetailModal 
          job={selectedJob} 
          onClose={() => setSelectedJob(null)} 
        />
      )}

      {/* Post Job Modal */}
      {isPostJobOpen && (
        <PostJobModal 
          onClose={() => setIsPostJobOpen(false)} 
        />
      )}
    </div>
  );
};
