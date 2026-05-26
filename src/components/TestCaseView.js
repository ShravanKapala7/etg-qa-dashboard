import React, { useState } from 'react';

const priorityColors = {
  Critical: { bg: 'rgba(242,107,107,.12)', color: '#f26b6b' },
  High: { bg: 'rgba(245,158,66,.12)', color: '#f59e42' },
  Medium: { bg: 'rgba(79,142,247,.15)', color: '#7fb3ff' },
  Low: { bg: 'rgba(107,114,128,.12)', color: '#9ca3af' }
};

const statusOptions = [
  { value: 'pending', label: '⏳ Pending' },
  { value: 'pass', label: '✅ Pass' },
  { value: 'fail', label: '❌ Fail' },
  { value: 'blocked', label: '🚫 Blocked' }
];

function TestCase({ tc, statuses, onStatusChange }) {
  const [open, setOpen] = useState(false);
  const status = statuses[tc.id] || tc.status;
  const pColors = priorityColors[tc.priority] || priorityColors.Low;

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 6, marginBottom: 8, overflow: 'hidden' }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--surface2)', cursor: 'pointer' }}
        onClick={() => setOpen(!open)}
      >
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent)', minWidth: 56 }}>{tc.id}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{tc.title}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{tc.comp}</div>
        </div>
        <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontFamily: 'var(--mono)', background: pColors.bg, color: pColors.color, marginRight: 8 }}>
          {tc.priority}
        </span>
        <select
          value={status}
          onChange={e => { e.stopPropagation(); onStatusChange(tc.id, e.target.value); }}
          onClick={e => e.stopPropagation()}
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: 4, padding: '2px 6px', fontSize: 11 }}
        >
          {statusOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <i className={`ti ${open ? 'ti-chevron-up' : 'ti-chevron-down'}`} style={{ fontSize: 14, color: 'var(--muted)', marginLeft: 6 }} />
      </div>

      {open && (
        <div style={{ padding: '14px 16px', fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, borderTop: '1px solid var(--border)' }}>
          <div style={{ marginBottom: 10 }}>
            <strong style={{ color: 'var(--text)', fontWeight: 500, display: 'block', marginBottom: 3 }}>Preconditions</strong>
            {tc.precond}
          </div>
          <div style={{ marginBottom: 10 }}>
            <strong style={{ color: 'var(--text)', fontWeight: 500, display: 'block', marginBottom: 3 }}>Steps</strong>
            <pre>{tc.steps}</pre>
          </div>
          <div style={{ marginBottom: 10 }}>
            <strong style={{ color: 'var(--text)', fontWeight: 500, display: 'block', marginBottom: 3 }}>Expected result</strong>
            {tc.expected}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TestCaseView({ data, statuses, onStatusChange }) {
  if (!data) return null;
  const tcs = data.testCases;
  const passed = tcs.filter(t => (statuses[t.id] || t.status) === 'pass').length;
  const failed = tcs.filter(t => (statuses[t.id] || t.status) === 'fail').length;
  const blocked = tcs.filter(t => (statuses[t.id] || t.status) === 'blocked').length;
  const pending = tcs.filter(t => (statuses[t.id] || t.status) === 'pending').length;

  const pct = Math.round(passed / tcs.length * 100);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 20 }}>
        {[
          { label: 'Passed', val: passed, color: 'var(--accent2)' },
          { label: 'Failed', val: failed, color: 'var(--danger)' },
          { label: 'Blocked', val: blocked, color: 'var(--muted)' },
          { label: 'Pending', val: pending, color: 'var(--warn)' }
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface2)', borderRadius: 6, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--mono)', color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface2)', borderRadius: 6, padding: '8px 12px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 12, color: 'var(--muted)' }}>Progress</span>
        <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent2)', borderRadius: 3, transition: 'width .3s' }} />
        </div>
        <span style={{ fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--accent2)' }}>{pct}%</span>
      </div>

      {tcs.map(tc => (
        <TestCase key={tc.id} tc={tc} statuses={statuses} onStatusChange={onStatusChange} />
      ))}
    </div>
  );
}
