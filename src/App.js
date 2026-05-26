import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DropDetail from './components/DropDetail';
import { INITIAL_REPORTS, COMPONENTS } from './data/reports';

const STORAGE_KEY = 'etg_qa_reports';
const STATUS_KEY = 'etg_qa_statuses';

function loadReports() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  } catch { return INITIAL_REPORTS; }
}

function loadStatuses() {
  try {
    const saved = localStorage.getItem(STATUS_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch { return {}; }
}

const badge = (bg, color, children) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 4, fontSize: 11, fontFamily: 'var(--mono)', background: bg, color }}>
    {children}
  </span>
);

export default function App() {
  const [reports, setReports] = useState(loadReports);
  const [statuses, setStatuses] = useState(loadStatuses);
  const [currentComp, setCurrentComp] = useState('Config');
  const [currentDrop, setCurrentDrop] = useState('017-018');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(reports)); }, [reports]);
  useEffect(() => { localStorage.setItem(STATUS_KEY, JSON.stringify(statuses)); }, [statuses]);

  const handleStatusChange = (tcId, val) => {
    setStatuses(prev => ({ ...prev, [tcId]: val }));
  };

  const handleSelectComp = (comp) => {
    setCurrentComp(comp);
    setCurrentDrop(null);
  };

  const handleSelectDrop = (drop) => {
    setCurrentDrop(drop);
  };

  const compData = reports[currentComp] || {};
  const drops = Object.keys(compData);
  const dropData = currentDrop ? compData[currentDrop] : null;

  const allTcs = drops.flatMap(d => (compData[d]?.testCases || []));
  const passedCount = allTcs.filter(t => (statuses[t.id] || t.status) === 'pass').length;
  const pendingCount = allTcs.filter(t => (statuses[t.id] || t.status) === 'pending').length;

  const totalFiles = drops.reduce((a, d) => a + (compData[d]?.filesChanged || 0), 0);
  const totalIssues = drops.length;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        reports={reports}
        currentComp={currentComp}
        currentDrop={currentDrop}
        onSelectComp={handleSelectComp}
        onSelectDrop={handleSelectDrop}
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>
              {currentComp}{currentDrop ? ` — Drop ${currentDrop.replace('-', ' → ')}` : ' — All Drops'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)', marginTop: 2 }}>
              {dropData?.buildTag || 'etg-config-unitedstates · rel-25oh0005'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {badge('rgba(45,212,164,.12)', '#2dd4a4', `${passedCount} passed`)}
            {badge('rgba(245,158,66,.12)', '#f59e42', `${pendingCount} pending`)}
          </div>
        </div>

        <div style={{ padding: 24, flex: 1 }}>
          {!currentDrop && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
                {[
                  { label: 'Drops loaded', val: drops.length, color: 'var(--accent)' },
                  { label: 'Files changed', val: totalFiles, color: 'var(--warn)' },
                  { label: 'Test cases', val: allTcs.length, color: 'var(--text)' },
                  { label: 'Issues fixed', val: totalIssues, color: 'var(--accent2)' }
                ].map(s => (
                  <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px' }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--mono)', color: s.color }}>{s.val}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>Drops</div>

              {drops.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--muted)' }}>
                  <i className="ti ti-folder-off" style={{ fontSize: 36, display: 'block', marginBottom: 12, opacity: .4 }} />
                  <p style={{ fontSize: 13 }}>No diff reports yet for <strong style={{ color: 'var(--text)' }}>{currentComp}</strong>.</p>
                  <p style={{ fontSize: 12, marginTop: 6 }}>Upload a diff document in Claude and the reports will appear here automatically.</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {drops.map(drop => {
                    const d = compData[drop];
                    const tcs = d.testCases || [];
                    const passed = tcs.filter(t => (statuses[t.id] || t.status) === 'pass').length;
                    const pct = tcs.length ? Math.round(passed / tcs.length * 100) : 0;
                    return (
                      <div key={drop}
                        onClick={() => handleSelectDrop(drop)}
                        style={{
                          background: 'var(--surface)', border: `1px solid ${currentDrop === drop ? 'var(--accent)' : 'var(--border)'}`,
                          borderRadius: 8, padding: 16, cursor: 'pointer',
                          background: currentDrop === drop ? 'rgba(79,142,247,.04)' : 'var(--surface)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>Drop {d.from} → {d.to}</div>
                            <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)', marginTop: 2 }}>{d.date} · {d.changesets} changesets</div>
                          </div>
                          {badge(d.issueStatus === 'closed' ? 'rgba(45,212,164,.12)' : 'rgba(245,158,66,.12)', d.issueStatus === 'closed' ? '#2dd4a4' : '#f59e42', `${d.issue} ${d.issueStatus}`)}
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                          {badge('rgba(107,114,128,.12)', '#9ca3af', <><i className="ti ti-file" style={{ fontSize: 11 }} />{d.filesChanged} files</>)}
                          {badge('rgba(79,142,247,.15)', '#7fb3ff', <><i className="ti ti-checklist" style={{ fontSize: 11 }} />{tcs.length} test cases</>)}
                          {badge(pct === 100 ? 'rgba(45,212,164,.12)' : pct > 0 ? 'rgba(245,158,66,.12)' : 'rgba(107,114,128,.12)', pct === 100 ? '#2dd4a4' : pct > 0 ? '#f59e42' : '#9ca3af', `${pct}% passed`)}
                        </div>
                        <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border)', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {d.diff.files.map((f, i) => (
                            <span key={i} style={{ fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--muted)', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px' }}>
                              {f.split('/').pop()}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {currentDrop && dropData && (
            <>
              <div style={{ marginBottom: 16 }}>
                <button
                  onClick={() => setCurrentDrop(null)}
                  style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', padding: '5px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <i className="ti ti-arrow-left" style={{ fontSize: 13 }} /> All drops
                </button>
              </div>
              <DropDetail
                dropKey={currentDrop}
                data={dropData}
                statuses={statuses}
                onStatusChange={handleStatusChange}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
