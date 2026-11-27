import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Building2, 
  Code2, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Target, 
  Layers, 
  Compass, 
  Users, 
  BookOpen, 
  Award,
  Clock,
  MapPin,
  Flame
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { initialJobs } from '../data/jobsData';
import { companiesData } from '../data/companiesData';
import { dsaSheetData } from '../data/dsaSheetData';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  setSelectedCompanyId?: (id: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  const { solvedProblemIds, applications, aptitudeScore } = useApp();

  const totalDsaProblems = dsaSheetData.reduce((acc, topic) => acc + topic.problems.length, 0);
  const solvedPercent = totalDsaProblems > 0 ? Math.round((solvedProblemIds.length / totalDsaProblems) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(180deg, rgba(37, 99, 235, 0.08) 0%, rgba(11, 15, 25, 0) 100%)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '3.5rem 2rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <span className="badge badge-blue">
              <Sparkles size={13} />
              The All-in-One Placement & Off-Campus Platform
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
            color: 'var(--text-main)'
          }}>
            From Concept Prep to <span style={{ color: '#60a5fa' }}>Dream Offer</span>.
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            marginBottom: '2rem',
            maxWidth: '680px',
            margin: '0 auto 2rem'
          }}>
            Streamline your tech interview journey: practice <strong>Topic-wise DSA</strong>, master <strong>Aptitude & Core CS</strong>, decipher <strong>Company Exam Patterns</strong>, and land verified <strong>SDE Roles & Internships</strong>.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className="btn btn-primary"
              style={{ padding: '0.8rem 1.6rem', fontSize: '1rem' }}
              onClick={() => setActiveTab('jobs')}
            >
              <Briefcase size={18} />
              <span>Explore Verified Jobs</span>
              <ArrowRight size={16} />
            </button>

            <button 
              className="btn btn-secondary"
              style={{ padding: '0.8rem 1.6rem', fontSize: '1rem' }}
              onClick={() => setActiveTab('dsa')}
            >
              <Code2 size={18} />
              <span>Topic-Wise DSA Sheet</span>
            </button>

            <button 
              className="btn btn-outline"
              style={{ padding: '0.8rem 1.4rem', fontSize: '1rem' }}
              onClick={() => setActiveTab('prep')}
            >
              <GraduationCap size={18} />
              <span>Prep Hub & Formulas</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1.25rem',
          marginTop: '3rem',
          maxWidth: '960px',
          margin: '3rem auto 0',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-subtle)'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#60a5fa' }}>{initialJobs.length}+</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Active Tech Openings</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#34d399' }}>{totalDsaProblems} Problems</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Curated DSA Sheet</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fbbf24' }}>{companiesData.length} Companies</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Exam & OA Blueprints</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#a78bfa' }}>5 Core Domains</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>OS, DBMS, CN, Aptitude, HR</div>
          </div>
        </div>
      </section>

      {/* User Quick Progress Banner */}
      <section className="card" style={{
        background: 'var(--bg-surface-elevated)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
        padding: '1.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            background: 'var(--accent-primary)',
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <Target size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.2rem' }}>
              Your Placement Readiness Tracker
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              DSA: <strong>{solvedProblemIds.length}/{totalDsaProblems} ({solvedPercent}%)</strong> | Applications Tracked: <strong>{applications.length}</strong> | Aptitude Score: <strong>{aptitudeScore.correct}/{aptitudeScore.attempted}</strong>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('dsa')}>
            Continue DSA Sheet
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('jobs')}>
            Track Applications
          </button>
        </div>
      </section>

      {/* Core Platform Pillars Grid */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
            Explore Preparation Modules
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Structured resources tailored for campus drives and top-tier product engineering bars.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {/* Job Portal Card */}
          <div 
            className="card" 
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            onClick={() => setActiveTab('jobs')}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(37, 99, 235, 0.15)', color: '#60a5fa', padding: '0.6rem', borderRadius: 'var(--radius-md)' }}>
                  <Briefcase size={22} />
                </div>
                <span className="badge badge-blue">{initialJobs.length} Live Openings</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Job & Internship Portal</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Explore curated software roles from startups to MNCs with clear eligibility, CTC breakdowns, and a live personal Application Tracker.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#60a5fa', fontWeight: 600, fontSize: '0.9rem' }}>
              <span>Browse Openings</span>
              <ArrowRight size={15} />
            </div>
          </div>

          {/* Dedicated DSA Sheet Card */}
          <div 
            className="card" 
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            onClick={() => setActiveTab('dsa')}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '0.6rem', borderRadius: 'var(--radius-md)' }}>
                  <Code2 size={22} />
                </div>
                <span className="badge badge-green">{solvedProblemIds.length} Solved</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Topic-Wise DSA Sheet</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Arrays, Two Pointers, Trees, Graphs, and DP with problem constraints, approach hints, multi-language solutions (C++, Java, Python, JS), and persistent progress.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontWeight: 600, fontSize: '0.9rem' }}>
              <span>Open DSA Tracker</span>
              <ArrowRight size={15} />
            </div>
          </div>

          {/* Company Hiring Blueprints */}
          <div 
            className="card" 
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            onClick={() => setActiveTab('companies')}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', padding: '0.6rem', borderRadius: 'var(--radius-md)' }}>
                  <Building2 size={22} />
                </div>
                <span className="badge badge-amber">Patterns & PYQs</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Company Hiring Processes</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Round structures, CGPA cutoffs, Online Assessment section breakdowns, negative marking rules, and previous year interview questions.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#fbbf24', fontWeight: 600, fontSize: '0.9rem' }}>
              <span>View Company Blueprints</span>
              <ArrowRight size={15} />
            </div>
          </div>

          {/* Aptitude & Core CS Hub */}
          <div 
            className="card" 
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            onClick={() => setActiveTab('prep')}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#22d3ee', padding: '0.6rem', borderRadius: 'var(--radius-md)' }}>
                  <GraduationCap size={22} />
                </div>
                <span className="badge badge-cyan">Aptitude + Core + HR</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Preparation Hub</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Aptitude formula cheat sheets, interactive timed quizzes, OS/DBMS/CN flashcards, and the STAR framework HR simulator.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#22d3ee', fontWeight: 600, fontSize: '0.9rem' }}>
              <span>Start Practicing</span>
              <ArrowRight size={15} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Preview */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Featured Job Openings</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Top tier engineering roles and internships hiring this week</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => setActiveTab('jobs')}>
            View All ({initialJobs.length})
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
          {initialJobs.slice(0, 3).map(job => (
            <div 
              key={job.id} 
              className="card"
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              onClick={() => setActiveTab('jobs')}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                      {job.title}
                    </h4>
                    <span style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.9rem' }}>{job.company}</span>
                  </div>
                  <span className="badge badge-green">{job.salary}</span>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {job.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                  {job.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>{skill}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={13} /> {job.location}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={13} /> {job.workMode}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Company Exam Patterns */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Company Hiring Blueprints</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Exact round formats, OA syllabus, and previous year questions</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => setActiveTab('companies')}>
            View All Guides
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {companiesData.slice(0, 4).map(comp => (
            <div 
              key={comp.id}
              className="card"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveTab('companies')}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{comp.name}</h4>
                <span className="badge badge-amber" style={{ fontSize: '0.72rem' }}>{comp.tier}</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#60a5fa', fontWeight: 600, marginBottom: '0.5rem' }}>
                Package: {comp.avgPackage}
              </p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                OA: {comp.oaPattern.totalDuration} ({comp.oaPattern.platform})
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {comp.rounds.length} Selection Rounds Breakdown
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
