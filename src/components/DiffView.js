import React from 'react';

const typeColors = { modified: '#f59e42', added: '#2dd4a4', fixed: '#4f8ef7' };

export default function DiffView({ data }) {
  if (!data) return null;
  const { diff } = data;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <i className="ti ti-git-branch" style={{ fontSize: 16, color: 'var(--accent)' }} />
        <span style={{ fontWeight: 600, fontSize: 14 }}>{diff.title}</span>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8 }}>
          Changes ({diff.changes.length})
        </div>
        {diff.changes.map((c, i) => (
          <div key={i} style={{
            display: 'flex', gap: 12, padding: '10px 12px', borderRadius: 6,
            background: 'var(--surface2)', marginBottom: 6,
            borderLeft: `3px solid ${typeColors[c.type]}`
          }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: typeColors[c.type], minWidth: 64, paddingTop: 1 }}>
              {c.type}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 3 }}>{c.label}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{c.val}</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8 }}>
          Files changed ({diff.files.length})
        </div>
        {diff.files.map((f, i) => (
          <div key={i} style={{
            padding: '5px 10px', fontSize: 11, fontFamily: 'var(--mono)',
            color: 'var(--muted)', background: 'var(--surface2)',
            borderRadius: 4, marginBottom: 4
          }}>
            <i className="ti ti-file-code" style={{ fontSize: 12, marginRight: 6 }} />
            {f}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, padding: '12px 14px', background: 'var(--surface2)', borderRadius: 6, border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Issue closed</div>
        <div style={{ fontWeight: 600 }}>{data.issue} — {data.issueStatus}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>by {data.author} on {data.date}</div>
      </div>
    </div>
  );
}
