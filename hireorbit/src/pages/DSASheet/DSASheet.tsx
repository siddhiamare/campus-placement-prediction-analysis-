import React, { useState, useMemo } from 'react';
import { 
  Code2, 
  Search, 
  CheckCircle2, 
  Circle, 
  Bookmark, 
  BookmarkCheck, 
  ExternalLink, 
  Filter, 
  ChevronDown, 
  ChevronRight, 
  Sparkles,
  BarChart3,
  Award,
  Layers,
  Flame
} from 'lucide-react';
import { dsaSheetData } from '../../data/dsaSheetData';
import { DSAProblem, DSATopic } from '../../types';
import { useApp } from '../../context/AppContext';
import { ProblemDetailModal } from './ProblemDetailModal';

export const DSASheet: React.FC = () => {
  const { solvedProblemIds, toggleProblemSolved, savedProblemIds, toggleSaveProblem } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedProblem, setSelectedProblem] = useState<DSAProblem | null>(null);
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>(() => dsaSheetData.map(t => t.id));

  const allProblems = useMemo(() => {
    return dsaSheetData.flatMap(t => t.problems);
  }, []);

  const totalCount = allProblems.length;
  const solvedCount = solvedProblemIds.length;
  const easySolved = allProblems.filter(p => p.difficulty === 'Easy' && solvedProblemIds.includes(p.id)).length;
  const easyTotal = allProblems.filter(p => p.difficulty === 'Easy').length;
  const medSolved = allProblems.filter(p => p.difficulty === 'Medium' && solvedProblemIds.includes(p.id)).length;
  const medTotal = allProblems.filter(p => p.difficulty === 'Medium').length;
  const hardSolved = allProblems.filter(p => p.difficulty === 'Hard' && solvedProblemIds.includes(p.id)).length;
  const hardTotal = allProblems.filter(p => p.difficulty === 'Hard').length;

  const toggleTopicExpand = (topicId: string) => {
    if (expandedTopicIds.includes(topicId)) {
      setExpandedTopicIds(expandedTopicIds.filter(id => id !== topicId));
    } else {
      setExpandedTopicIds([...expandedTopicIds, topicId]);
    }
  };

  const expandAll = () => setExpandedTopicIds(dsaSheetData.map(t => t.id));
  const collapseAll = () => setExpandedTopicIds([]);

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
              <Code2 size={16} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Dedicated Topic-Wise DSA Sheet</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Curated placement roadmap covering Arrays, Two Pointers, Trees, Graphs, and DP with multi-language solutions.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-outline btn-sm" onClick={expandAll}>Expand All</button>
          <button className="btn btn-outline btn-sm" onClick={collapseAll}>Collapse All</button>
        </div>
      </div>

      {/* Analytics Overview Card */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #131b2e 0%, #111827 100%)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        alignItems: 'center'
      }}>
        {/* Overall Completion Circle / Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>Total Progress</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34d399' }}>
              {totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0}%
            </span>
          </div>
          <div style={{ height: '8px', background: 'var(--bg-primary)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
            <div style={{
              height: '100%',
              width: `${totalCount > 0 ? (solvedCount / totalCount) * 100 : 0}%`,
              background: 'linear-gradient(90deg, #2563eb, #10b981)',
              borderRadius: '4px',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <strong>{solvedCount}</strong> of <strong>{totalCount}</strong> problems solved
          </div>
        </div>

        {/* Easy / Med / Hard breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ color: '#34d399', fontWeight: 600 }}>Easy: {easySolved}/{easyTotal}</span>
            <span style={{ color: '#fbbf24', fontWeight: 600 }}>Medium: {medSolved}/{medTotal}</span>
            <span style={{ color: '#f87171', fontWeight: 600 }}>Hard: {hardSolved}/{hardTotal}</span>
          </div>
          <div style={{ display: 'flex', height: '6px', borderRadius: '3px', overflow: 'hidden', background: 'var(--bg-primary)' }}>
            <div style={{ width: `${easyTotal > 0 ? (easySolved / totalCount) * 100 : 0}%`, background: '#10b981' }} />
            <div style={{ width: `${medTotal > 0 ? (medSolved / totalCount) * 100 : 0}%`, background: '#f59e0b' }} />
            <div style={{ width: `${hardTotal > 0 ? (hardSolved / totalCount) * 100 : 0}%`, background: '#ef4444' }} />
          </div>
        </div>

        {/* Starred count */}
        <div style={{ textAlign: 'right' }}>
          <div className="badge badge-amber" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
            <Bookmark size={14} /> {savedProblemIds.length} Starred Problems
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
            <button
              key={diff}
              className={`btn btn-sm ${selectedDifficulty === diff ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedDifficulty(diff)}
            >
              {diff}
            </button>
          ))}

          <div style={{ width: '1px', background: 'var(--border-subtle)', margin: '0 0.25rem' }} />

          {['All', 'Solved', 'Unsolved', 'Starred'].map(status => (
            <button
              key={status}
              className={`btn btn-sm ${selectedStatus === status ? 'btn-secondary' : 'btn-outline'}`}
              style={{ borderColor: selectedStatus === status ? '#3b82f6' : undefined }}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '0.4rem 0.85rem',
          gap: '0.5rem',
          minWidth: '260px'
        }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search problem title or company..."
            className="input-text"
            style={{ border: 'none', background: 'transparent', padding: '0.2rem 0', fontSize: '0.85rem' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Topic by Topic Problem List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {dsaSheetData.map(topic => {
          const isExpanded = expandedTopicIds.includes(topic.id);

          // Filter problems within this topic
          const filteredProblems = topic.problems.filter(p => {
            if (selectedDifficulty !== 'All' && p.difficulty !== selectedDifficulty) return false;
            if (selectedStatus === 'Solved' && !solvedProblemIds.includes(p.id)) return false;
            if (selectedStatus === 'Unsolved' && solvedProblemIds.includes(p.id)) return false;
            if (selectedStatus === 'Starred' && !savedProblemIds.includes(p.id)) return false;

            if (searchQuery.trim()) {
              const q = searchQuery.toLowerCase();
              const matchesTitle = p.title.toLowerCase().includes(q);
              const matchesCompany = p.companies.some(c => c.toLowerCase().includes(q));
              if (!matchesTitle && !matchesCompany) return false;
            }

            return true;
          });

          const topicSolved = topic.problems.filter(p => solvedProblemIds.includes(p.id)).length;
          const topicTotal = topic.problems.length;
          const topicPercent = topicTotal > 0 ? Math.round((topicSolved / topicTotal) * 100) : 0;

          if (filteredProblems.length === 0 && (searchQuery || selectedDifficulty !== 'All' || selectedStatus !== 'All')) {
            return null; // hide empty sections during filter
          }

          return (
            <div key={topic.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
              {/* Topic Header Accordion */}
              <div
                style={{
                  padding: '1.2rem 1.5rem',
                  background: 'var(--bg-surface-elevated)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  borderBottom: isExpanded ? '1px solid var(--border-subtle)' : 'none'
                }}
                onClick={() => toggleTopicExpand(topic.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    color: '#60a5fa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--accent-primary-subtle)',
                    padding: '0.45rem',
                    borderRadius: 'var(--radius-md)'
                  }}>
                    <Layers size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>{topic.name}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{topic.description}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: topicPercent === 100 ? '#34d399' : 'var(--text-main)' }}>
                      {topicSolved} / {topicTotal} Solved ({topicPercent}%)
                    </div>
                    <div style={{ width: '100px', height: '4px', background: 'var(--bg-primary)', borderRadius: '2px', overflow: 'hidden', marginTop: '0.25rem' }}>
                      <div style={{ height: '100%', width: `${topicPercent}%`, background: topicPercent === 100 ? '#10b981' : '#3b82f6' }} />
                    </div>
                  </div>

                  <div style={{ color: 'var(--text-muted)' }}>
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </div>
                </div>
              </div>

              {/* Problems Table / List */}
              {isExpanded && (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {filteredProblems.map((prob, pIdx) => {
                    const isSolved = solvedProblemIds.includes(prob.id);
                    const isSaved = savedProblemIds.includes(prob.id);

                    return (
                      <div
                        key={prob.id}
                        style={{
                          padding: '0.9rem 1.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                          borderBottom: pIdx !== filteredProblems.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                          background: isSolved ? 'rgba(16, 185, 129, 0.03)' : 'transparent',
                          transition: 'background 0.15s ease'
                        }}
                      >
                        {/* Checkbox and Title */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                          <button
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: isSolved ? '#10b981' : 'var(--text-muted)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              padding: 0
                            }}
                            onClick={() => toggleProblemSolved(prob.id)}
                            title={isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
                          >
                            {isSolved ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                          </button>

                          <div 
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedProblem(prob)}
                          >
                            <span style={{
                              fontWeight: 600,
                              fontSize: '0.92rem',
                              color: isSolved ? 'var(--text-secondary)' : 'var(--text-main)',
                              textDecoration: isSolved ? 'line-through' : 'none'
                            }}>
                              {prob.title}
                            </span>
                          </div>
                        </div>

                        {/* Difficulty and Companies */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', gap: '0.3rem' }}>
                            {prob.companies.slice(0, 3).map(c => (
                              <span key={c} className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{c}</span>
                            ))}
                          </div>

                          <span className={`badge ${prob.difficulty === 'Easy' ? 'badge-green' : prob.difficulty === 'Medium' ? 'badge-amber' : 'badge-red'}`} style={{ fontSize: '0.72rem' }}>
                            {prob.difficulty}
                          </span>

                          <button
                            style={{ background: 'transparent', border: 'none', color: isSaved ? '#34d399' : 'var(--text-muted)', cursor: 'pointer' }}
                            onClick={() => toggleSaveProblem(prob.id)}
                            title={isSaved ? 'Starred' : 'Star'}
                          >
                            {isSaved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
                          </button>

                          <button
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                            onClick={() => setSelectedProblem(prob)}
                          >
                            <span>Solution</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Problem Detail & Solution Modal */}
      {selectedProblem && (
        <ProblemDetailModal
          problem={selectedProblem}
          onClose={() => setSelectedProblem(null)}
        />
      )}
    </div>
  );
};
