import React, { useState } from 'react';
import { 
  GraduationCap, 
  Calculator, 
  Cpu, 
  Users, 
  Sparkles,
  FileText
} from 'lucide-react';
import { AptitudePractice } from './AptitudePractice';
import { TechnicalCore } from './TechnicalCore';
import { HRGuide } from './HRGuide';
import { ResumeATSChecker } from './ResumeATSChecker';

export const PrepHub: React.FC = () => {
  const [activePrepTab, setActivePrepTab] = useState<'aptitude' | 'tech' | 'hr' | 'ats'>('aptitude');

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
              <GraduationCap size={16} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Interview Preparation Hub</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Aptitude cheat-sheets, OS/DBMS/CN flashcards & interview FAQs, behavioral STAR simulator, and ATS keyword checker.
          </p>
        </div>
      </div>

      {/* Sub Module Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
        <button
          className={`btn btn-sm ${activePrepTab === 'aptitude' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActivePrepTab('aptitude')}
        >
          <Calculator size={15} />
          <span>Aptitude (Quant, Reasoning, Verbal)</span>
        </button>

        <button
          className={`btn btn-sm ${activePrepTab === 'tech' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActivePrepTab('tech')}
        >
          <Cpu size={15} />
          <span>Technical Core (OS, DBMS, SQL, CN, OOPs)</span>
        </button>

        <button
          className={`btn btn-sm ${activePrepTab === 'hr' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActivePrepTab('hr')}
        >
          <Users size={15} />
          <span>HR & Behavioral (STAR Method)</span>
        </button>

        <button
          className={`btn btn-sm ${activePrepTab === 'ats' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActivePrepTab('ats')}
        >
          <Sparkles size={15} color="#60a5fa" />
          <span>Resume ATS Keyword Analyzer</span>
        </button>
      </div>

      {/* Render selected module */}
      {activePrepTab === 'aptitude' && <AptitudePractice />}
      {activePrepTab === 'tech' && <TechnicalCore />}
      {activePrepTab === 'hr' && <HRGuide />}
      {activePrepTab === 'ats' && <ResumeATSChecker />}
    </div>
  );
};
