import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  ChevronRight, 
  Clock, 
  GraduationCap, 
  Layers, 
  Sparkles,
  Award
} from 'lucide-react';
import { companiesData } from '../../data/companiesData';
import { CompanyHiringGuide } from '../../types';
import { CompanyDetailModal } from './CompanyDetailModal';

export const CompanyList: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCompany, setActiveCompany] = useState<CompanyHiringGuide | null>(null);

  const tiers = ['All', 'Tier 1 Tech', 'IT & Consulting'];

  const filteredCompanies = companiesData.filter(c => {
    if (selectedTier !== 'All' && c.tier !== selectedTier) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.headquarters.toLowerCase().includes(q)) return false;
    }
    return true;
  });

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
              <Building2 size={16} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Company Hiring Process & Exam Blueprints</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Exact eligibility criteria, Online Assessment (OA) section patterns, duration, marking schemes, and previous year questions.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {tiers.map(t => (
            <button
              key={t}
              className={`btn btn-sm ${selectedTier === t ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedTier(t)}
            >
              {t}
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
            placeholder="Search company (e.g. Google, TCS)..."
            className="input-text"
            style={{ border: 'none', background: 'transparent', padding: '0.2rem 0', fontSize: '0.85rem' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Company Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem'
      }}>
        {filteredCompanies.map(company => (
          <div
            key={company.id}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
            onClick={() => setActiveCompany(company)}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                    width: '46px',
                    height: '46px',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#60a5fa'
                  }}>
                    {company.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>{company.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{company.headquarters.split('/')[0]}</span>
                  </div>
                </div>

                <span className="badge badge-amber">{company.tier}</span>
              </div>

              {/* Quick Info Matrix */}
              <div style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                marginBottom: '1rem',
                fontSize: '0.82rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Avg CTC Package:</span>
                  <strong style={{ color: '#34d399' }}>{company.avgPackage}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Academic Cutoff:</span>
                  <strong style={{ color: 'var(--text-main)' }}>{company.eligibility.cgpaCutoff.split(' ')[0]}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>OA Duration:</span>
                  <strong style={{ color: '#60a5fa' }}>{company.oaPattern.totalDuration}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                <span className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                  {company.rounds.length} Selection Rounds
                </span>
                <span className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                  {company.previousYearQuestions.length} Sample PYQs
                </span>
              </div>
            </div>

            {/* Bottom Link */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
              color: '#60a5fa',
              fontWeight: 600
            }}>
              <span>View Full Round Blueprint</span>
              <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>

      {/* Company Detail Modal */}
      {activeCompany && (
        <CompanyDetailModal
          company={activeCompany}
          onClose={() => setActiveCompany(null)}
        />
      )}
    </div>
  );
};
