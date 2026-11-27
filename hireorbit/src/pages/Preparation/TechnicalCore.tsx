import React, { useState } from 'react';
import { 
  Server, 
  Database, 
  Globe, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Code2, 
  BookOpen,
  Sparkles
} from 'lucide-react';
import { coreTechData } from '../../data/coreTechData';

export const TechnicalCore: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>('Operating Systems');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const subjects = ['Operating Systems', 'DBMS & SQL', 'Computer Networks', 'System Design', 'OOPs & C++ / Java'];

  const currentTopic = coreTechData.find(t => t.subject === selectedSubject) || coreTechData[0];

  const getSubjectIcon = (sub: string) => {
    switch (sub) {
      case 'Operating Systems': return <Cpu size={16} />;
      case 'DBMS & SQL': return <Database size={16} />;
      case 'Computer Networks': return <Globe size={16} />;
      case 'System Design': return <Layers size={16} />;
      case 'OOPs & C++ / Java': return <Code2 size={16} />;
      default: return <Server size={16} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Subject Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
        {subjects.map(sub => (
          <button
            key={sub}
            className={`btn btn-sm ${selectedSubject === sub ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => {
              setSelectedSubject(sub);
              setOpenFaqIndex(0);
            }}
          >
            {getSubjectIcon(sub)}
            <span>{sub}</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {/* Core Summary Card */}
        <div className="card" style={{ background: 'linear-gradient(135deg, #131d33 0%, #111827 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-blue">{currentTopic.subject}</span>
            <span className="badge badge-neutral">Essential Interview Notes</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>{currentTopic.title}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>{currentTopic.summary}</p>
        </div>

        {/* Key Concepts High Yield Points */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} /> High-Yield Revision Points & Architecture
          </h3>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {currentTopic.keyPoints.map((pt, i) => (
              <li key={i} style={{ lineHeight: 1.6 }}>{pt}</li>
            ))}
          </ul>
        </div>

        {/* Code Snippets / SQL Queries if any */}
        {currentTopic.codeSnippets && (
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code2 size={18} /> Commonly Tested SQL Queries / Snippets
            </h3>

            {currentTopic.codeSnippets.map((snip, idx) => (
              <div key={idx} style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                overflowX: 'auto',
                color: '#e2e8f0',
                lineHeight: 1.6
              }}>
                <pre>{snip.code}</pre>
              </div>
            ))}
          </div>
        )}

        {/* Interview FAQs Accordion */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Frequently Asked Interview Questions (With Ideal Answers)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {currentTopic.faqs.map((faq, fIdx) => {
              const isOpen = openFaqIndex === fIdx;

              return (
                <div
                  key={fIdx}
                  style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    transition: 'border-color 0.15s ease'
                  }}
                >
                  <div
                    style={{
                      padding: '0.9rem 1.15rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      background: isOpen ? 'var(--bg-surface-elevated)' : 'transparent'
                    }}
                    onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: '0.9rem' }}>Q{fIdx + 1}.</span>
                      <h4 style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-main)' }}>{faq.question}</h4>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{
                      padding: '1rem 1.25rem',
                      borderTop: '1px solid var(--border-subtle)',
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      background: 'rgba(17, 24, 39, 0.5)'
                    }}>
                      <div style={{ whiteSpace: 'pre-line', marginBottom: '0.75rem' }}>
                        {faq.answer}
                      </div>

                      {faq.importantFor && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.75rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Asked in:</span>
                          {faq.importantFor.map(comp => (
                            <span key={comp} className="badge badge-amber" style={{ fontSize: '0.7rem' }}>{comp}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
