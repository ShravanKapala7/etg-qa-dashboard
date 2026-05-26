import React, { useState } from 'react';
import DiffView from './DiffView';
import ImpactView from './ImpactView';
import TestCaseView from './TestCaseView';

const TABS = ['Diff summary', 'Impact analysis', 'Test cases'];

export default function DropDetail({ dropKey, data, statuses, onStatusChange }) {
  const [tab, setTab] = useState(0);
  if (!data) return null;

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {TABS.map((t, i) => (
          <div key={t}
            onClick={() => setTab(i)}
            style={{
              padding: '10px 20px', fontSize: 13, cursor: 'pointer',
              color: tab === i ? 'var(--accent)' : 'var(--muted)',
              borderBottom: `2px solid ${tab === i ? 'var(--accent)' : 'transparent'}`,
              transition: 'all .15s'
            }}
          >
            {t}{i === 2 ? ` (${data.testCases.length})` : ''}
          </div>
        ))}
      </div>
      <div style={{ padding: 20 }}>
        {tab === 0 && <DiffView data={data} />}
        {tab === 1 && <ImpactView data={data} />}
        {tab === 2 && <TestCaseView data={data} statuses={statuses} onStatusChange={onStatusChange} />}
      </div>
    </div>
  );
}
