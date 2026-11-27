import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Lightbulb, 
  FileText,
  Copy,
  Check
} from 'lucide-react';
import { DSAProblem } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProblemDetailModalProps {
  problem: DSAProblem | null;
  onClose: () => void;
}

export const ProblemDetailModal: React.FC<ProblemDetailModalProps> = ({ problem, onClose }) => {
  const { solvedProblemIds, toggleProblemSolved, savedProblemIds, toggleSaveProblem, problemNotes, saveProblemNote } = useApp();

  const [activeLang, setActiveLang] = useState<'cpp' | 'java' | 'python' | 'javascript'>('cpp');
  const [copied, setCopied] = useState(false);
  const [noteText, setNoteText] = useState(() => problem ? (problemNotes[problem.id] || '') : '');

  if (!problem) return null;

  const isSolved = solvedProblemIds.includes(problem.id);
  const isSaved = savedProblemIds.includes(problem.id);

  const selectedSolution = problem.solutions.find(s => s.language === activeLang) || problem.solutions[0];

  const handleCopyCode = () => {
    if (!selectedSolution) return;
    navigator.clipboard.writeText(selectedSolution.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveNote = () => {
    saveProblemNote(problem.id, noteText);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '840px' }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{problem.topic}</span>
              <span className={`badge ${problem.difficulty === 'Easy' ? 'badge-green' : problem.difficulty === 'Medium' ? 'badge-amber' : 'badge-red'}`}>
                {problem.difficulty}
              </span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {problem.title}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <button
              className={`btn btn-sm ${isSolved ? 'btn-success' : 'btn-outline'}`}
              onClick={() => toggleProblemSolved(problem.id)}
            >
              <CheckCircle2 size={16} />
              <span>{isSolved ? 'Solved ✓' : 'Mark Solved'}</span>
            </button>

            <button
              className={`btn btn-sm ${isSaved ? 'btn-secondary' : 'btn-outline'}`}
              onClick={() => toggleSaveProblem(problem.id)}
              title={isSaved ? 'Starred' : 'Star Problem'}
            >
              {isSaved ? <BookmarkCheck size={16} color="#34d399" /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>

        {/* Company Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Asked at:</span>
          {problem.companies.map(c => (
            <span key={c} className="badge badge-neutral" style={{ fontSize: '0.75rem' }}>{c}</span>
          ))}
          {problem.leetcodeUrl && (
            <a
              href={problem.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="badge badge-cyan"
              style={{ fontSize: '0.75rem', textDecoration: 'none' }}
            >
              <ExternalLink size={12} /> Solve on LeetCode
            </a>
          )}
        </div>

        {/* Problem Statement */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
              Problem Statement
            </h4>
            <p style={{ lineHeight: 1.6 }}>{problem.problemStatement}</p>
          </div>

          {/* Examples */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
              Examples & Test Cases
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {problem.examples.map((ex, i) => (
                <div key={i} style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem'
                }}>
                  <div><strong style={{ color: '#60a5fa' }}>Input: </strong>{ex.input}</div>
                  <div><strong style={{ color: '#34d399' }}>Output: </strong>{ex.output}</div>
                  {ex.explanation && <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>Explanation: {ex.explanation}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Hints */}
          {problem.hints.length > 0 && (
            <div style={{
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem'
            }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fbbf24', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Lightbulb size={16} /> Key Approach Hints:
              </h4>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {problem.hints.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Multi-Language Code Solution */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {(['cpp', 'java', 'python', 'javascript'] as const).map(lang => (
                  <button
                    key={lang}
                    className={`btn btn-sm ${activeLang === lang ? 'btn-primary' : 'btn-outline'}`}
                    style={{ textTransform: 'uppercase', fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                    onClick={() => setActiveLang(lang)}
                  >
                    {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JS' : lang}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                  Time: {selectedSolution?.timeComplexity} | Space: {selectedSolution?.spaceComplexity}
                </span>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={handleCopyCode}
                  style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                >
                  {copied ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div style={{
              background: '#090d16',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              overflowX: 'auto',
              color: '#e2e8f0',
              lineHeight: 1.6
            }}>
              <pre>{selectedSolution?.code}</pre>
            </div>
          </div>

          {/* Personal Revision Notes */}
          <div style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <FileText size={15} color="#60a5fa" /> Your Personal Problem Notes & Edge Cases
              </label>
              <button className="btn btn-primary btn-sm" onClick={handleSaveNote} style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}>
                Save Note
              </button>
            </div>
            <textarea
              className="textarea-box"
              rows={2}
              placeholder="e.g. Edge case when array has all negative integers or length is 1..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
