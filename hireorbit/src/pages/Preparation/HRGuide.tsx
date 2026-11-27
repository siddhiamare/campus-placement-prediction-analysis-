import React, { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  MessageSquare, 
  Award, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { hrQuestionsData } from '../../data/hrData';

export const HRGuide: React.FC = () => {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(hrQuestionsData[0].id);
  const [userPracticeText, setUserPracticeText] = useState<string>('');

  const currentQ = hrQuestionsData.find(q => q.id === selectedQuestionId) || hrQuestionsData[0];

  // Simple STAR keywords presence detector for interactive feedback
  const hasSituation = /situation|when|during|at my|in our|project|college|team|while/i.test(userPracticeText);
  const hasTask = /task|goal|needed to|had to|responsible|objective|deadline/i.test(userPracticeText);
  const hasAction = /action|i did|i implemented|i created|i investigated|i analyzed|i proposed|i fixed|i coded/i.test(userPracticeText);
  const hasResult = /result|outcome|improved|reduced|won|completed|percentage|%|delivered|success/i.test(userPracticeText);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* STAR Framework Explainer Banner */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #182238 0%, #111827 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span className="badge badge-blue">Behavioral Interview Mastery</span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          The STAR Framework (Situation, Task, Action, Result)
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          Top tech companies (Amazon, Google, Microsoft) use behavioral questions to assess leadership, ownership, and emotional intelligence. Always structure your responses in 4 clear phases:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: '#60a5fa', fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.2rem' }}>S - Situation (15%)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Set the context, scale, and background challenge clearly.</div>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: '#34d399', fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.2rem' }}>T - Task (15%)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Define your exact role and what needed to be resolved.</div>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: '#fbbf24', fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.2rem' }}>A - Action (50%)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Detail the specific engineering or leadership steps YOU took.</div>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: '#22d3ee', fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.2rem' }}>R - Result (20%)</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Quantify the metrics, lessons learned, and business impact.</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Questions List Sidebar */}
        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1rem' }}>
          <h4 style={{ fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            Curated HR Questions
          </h4>
          {hrQuestionsData.map((q, idx) => (
            <div
              key={q.id}
              onClick={() => {
                setSelectedQuestionId(q.id);
                setUserPracticeText('');
              }}
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                background: selectedQuestionId === q.id ? 'var(--accent-primary-subtle)' : 'transparent',
                border: `1px solid ${selectedQuestionId === q.id ? 'rgba(59, 130, 246, 0.3)' : 'transparent'}`,
                color: selectedQuestionId === q.id ? '#60a5fa' : 'var(--text-secondary)',
                fontWeight: selectedQuestionId === q.id ? 700 : 500,
                fontSize: '0.85rem',
                lineHeight: 1.4,
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{idx + 1}.</span>
                <span>{q.question}</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                Tag: {q.category}
              </div>
            </div>
          ))}
        </aside>

        {/* Question Details & Simulator */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Question Card */}
          <div className="card">
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <span className="badge badge-amber">{currentQ.category}</span>
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
              "{currentQ.question}"
            </h3>
            <div style={{ fontSize: '0.88rem', color: '#60a5fa', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={15} /> <strong>What interviewer is looking for:</strong> {currentQ.purpose}
            </div>

            {/* STAR Breakdown Sample */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>Structured STAR Answer Architecture:</h4>
              <div style={{ background: 'var(--bg-primary)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid #60a5fa', fontSize: '0.88rem' }}>
                <strong style={{ color: '#60a5fa' }}>Situation: </strong>{currentQ.starFramework.situation}
              </div>
              <div style={{ background: 'var(--bg-primary)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid #34d399', fontSize: '0.88rem' }}>
                <strong style={{ color: '#34d399' }}>Task: </strong>{currentQ.starFramework.task}
              </div>
              <div style={{ background: 'var(--bg-primary)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid #fbbf24', fontSize: '0.88rem' }}>
                <strong style={{ color: '#fbbf24' }}>Action: </strong>{currentQ.starFramework.action}
              </div>
              <div style={{ background: 'var(--bg-primary)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid #22d3ee', fontSize: '0.88rem' }}>
                <strong style={{ color: '#22d3ee' }}>Result: </strong>{currentQ.starFramework.result}
              </div>
            </div>

            {/* Dos and Don'ts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h5 style={{ color: '#34d399', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} /> Best Practices (DOs)
                </h5>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {currentQ.dos.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h5 style={{ color: '#f87171', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <XCircle size={16} /> Red Flags to Avoid (DON'Ts)
                </h5>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {currentQ.donts.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Answer Simulator */}
          <div className="card" style={{ border: '1px solid #3b82f6' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MessageSquare size={18} /> Interactive Answer Simulator
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Type your own response to practice articulating in the STAR format before your live interview.
            </p>

            <textarea
              className="textarea-box"
              rows={4}
              placeholder="e.g. In my previous hackathon, we noticed our API response time spiked to 2.4 seconds due to unindexed SQL joins..."
              value={userPracticeText}
              onChange={(e) => setUserPracticeText(e.target.value)}
            />

            {/* Real-time STAR Checklist */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.75rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>STAR Elements Detected:</span>
              <span className={`badge ${hasSituation ? 'badge-green' : 'badge-neutral'}`} style={{ fontSize: '0.75rem' }}>
                {hasSituation ? '✓ Situation' : '○ Situation'}
              </span>
              <span className={`badge ${hasTask ? 'badge-green' : 'badge-neutral'}`} style={{ fontSize: '0.75rem' }}>
                {hasTask ? '✓ Task' : '○ Task'}
              </span>
              <span className={`badge ${hasAction ? 'badge-green' : 'badge-neutral'}`} style={{ fontSize: '0.75rem' }}>
                {hasAction ? '✓ Action' : '○ Action'}
              </span>
              <span className={`badge ${hasResult ? 'badge-green' : 'badge-neutral'}`} style={{ fontSize: '0.75rem' }}>
                {hasResult ? '✓ Result' : '○ Result'}
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
