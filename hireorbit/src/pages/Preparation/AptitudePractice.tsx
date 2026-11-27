import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw, 
  ChevronRight, 
  Award, 
  Sparkles,
  Calculator,
  Lightbulb
} from 'lucide-react';
import { aptitudeData } from '../../data/aptitudeData';
import { useApp } from '../../context/AppContext';

export const AptitudePractice: React.FC = () => {
  const { aptitudeScore, recordAptitudeAnswer, resetAptitudeScore } = useApp();

  const [selectedTopicId, setSelectedTopicId] = useState<string>(aptitudeData[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const currentTopic = aptitudeData.find(t => t.id === selectedTopicId) || aptitudeData[0];

  const filteredTopics = aptitudeData.filter(t => {
    if (filterCategory !== 'All' && t.category !== filterCategory) return false;
    return true;
  });

  const handleOptionSelect = (qId: string, optionIdx: number, correctIdx: number) => {
    if (selectedAnswers[qId] !== undefined) return; // already answered

    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIdx });
    setRevealedSolutions({ ...revealedSolutions, [qId]: true });
    recordAptitudeAnswer(optionIdx === correctIdx);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Category Pill Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['All', 'Quantitative', 'Logical Reasoning', 'Verbal Ability'].map(cat => (
            <button
              key={cat}
              className={`btn btn-sm ${filterCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="badge badge-green" style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
            <Award size={15} />
            <span>Score: {aptitudeScore.correct} / {aptitudeScore.attempted} ({aptitudeScore.attempted > 0 ? Math.round((aptitudeScore.correct / aptitudeScore.attempted) * 100) : 0}%)</span>
          </div>
          {aptitudeScore.attempted > 0 && (
            <button 
              className="btn btn-outline btn-sm"
              onClick={resetAptitudeScore}
              title="Reset scores"
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Topic Selector Sidebar */}
        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1rem' }}>
          <h4 style={{ fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            Modules & Topics
          </h4>
          {filteredTopics.map(t => (
            <div
              key={t.id}
              onClick={() => setSelectedTopicId(t.id)}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                background: selectedTopicId === t.id ? 'var(--accent-primary-subtle)' : 'transparent',
                border: `1px solid ${selectedTopicId === t.id ? 'rgba(59, 130, 246, 0.3)' : 'transparent'}`,
                color: selectedTopicId === t.id ? '#60a5fa' : 'var(--text-secondary)',
                fontWeight: selectedTopicId === t.id ? 700 : 500,
                fontSize: '0.88rem',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{t.title}</span>
                <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{t.questions.length} Qs</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {t.category}
              </div>
            </div>
          ))}
        </aside>

        {/* Main Content Area: Cheat Sheet & Practice */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Topic Title Card */}
          <div className="card" style={{ background: 'linear-gradient(135deg, #131d33 0%, #111827 100%)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <span className="badge badge-blue">{currentTopic.category}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{currentTopic.questions.length} Solved Questions</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.4rem' }}>{currentTopic.title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{currentTopic.description}</p>
          </div>

          {/* Formula & Shortcuts Cheat Sheet */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#60a5fa' }}>
              <Calculator size={18} /> Formula Cheat Sheet & Key Rules
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              {currentTopic.formulae.map((f, i) => (
                <div key={i} style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem 1rem'
                }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {f.name}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: '#34d399',
                    background: 'rgba(16, 185, 129, 0.1)',
                    padding: '0.35rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: '0.3rem'
                  }}>
                    {f.formula}
                  </div>
                  {f.note && <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>💡 {f.note}</div>}
                </div>
              ))}
            </div>

            {/* Key Tips */}
            <div>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fbbf24', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Lightbulb size={14} /> Quick Problem-Solving Tips:
              </h4>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {currentTopic.keyConcepts.map((k, idx) => (
                  <li key={idx}>{k}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Quiz Questions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
              Practice Assessment Questions
            </h3>

            {currentTopic.questions.map((q, qIndex) => {
              const userAnswer = selectedAnswers[q.id];
              const isAnswered = userAnswer !== undefined;
              const isCorrect = userAnswer === q.correctIndex;
              const showExplanation = revealedSolutions[q.id];

              return (
                <div key={q.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline' }}>
                      <span style={{ fontWeight: 800, color: '#60a5fa' }}>Q{qIndex + 1}.</span>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.5 }}>
                        {q.question}
                      </h4>
                    </div>

                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <span className={`badge ${q.difficulty === 'Easy' ? 'badge-green' : q.difficulty === 'Medium' ? 'badge-amber' : 'badge-red'}`}>
                        {q.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Company Tags */}
                  {q.companyTags && (
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {q.companyTags.map(tag => (
                        <span key={tag} className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                          🏢 {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Options */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                    {q.options.map((opt, optIdx) => {
                      let btnStyle: React.CSSProperties = {
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.75rem 1rem',
                        textAlign: 'left',
                        cursor: isAnswered ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.88rem',
                        transition: 'all 0.15s ease'
                      };

                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          btnStyle.background = 'rgba(16, 185, 129, 0.15)';
                          btnStyle.borderColor = '#10b981';
                          btnStyle.color = '#34d399';
                          btnStyle.fontWeight = 700;
                        } else if (userAnswer === optIdx) {
                          btnStyle.background = 'rgba(239, 68, 68, 0.15)';
                          btnStyle.borderColor = '#ef4444';
                          btnStyle.color = '#f87171';
                        }
                      }

                      return (
                        <div
                          key={optIdx}
                          style={btnStyle}
                          onClick={() => handleOptionSelect(q.id, optIdx, q.correctIndex)}
                        >
                          <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                          {isAnswered && optIdx === q.correctIndex && <CheckCircle2 size={16} color="#34d399" />}
                          {isAnswered && userAnswer === optIdx && optIdx !== q.correctIndex && <XCircle size={16} color="#f87171" />}
                        </div>
                      );
                    })}
                  </div>

                  {/* Step by step explanation */}
                  {isAnswered && (
                    <div style={{
                      background: isCorrect ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                      border: `1px solid ${isCorrect ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem',
                      fontSize: '0.88rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}>
                      <div style={{ fontWeight: 700, color: isCorrect ? '#34d399' : '#f87171', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        <span>{isCorrect ? 'Correct Answer!' : `Incorrect! Correct choice is: Option ${String.fromCharCode(65 + q.correctIndex)}`}</span>
                      </div>

                      <div style={{ whiteSpace: 'pre-line', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};
