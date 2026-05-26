import React from 'react';

const levelColors = { red: { bg: 'rgba(242,107,107,.12)', color: '#f26b6b' }, warn: { bg: 'rgba(245,158,66,.12)', color: '#f59e42' }, blue: { bg: 'rgba(79,142,247,.15)', color: '#7fb3ff' } };

export default function ImpactView({ data }) {
  if (!data) return null;
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 12 }}>
        Impacted components
      </div>
      {data.impact.map((item, i) => {
        const colors = levelColors[item.color] || levelColors.blue;
        return (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: 12,
            padding: '12px 14px', borderRadius: 6,
            background: 'var(--surface2)', marginBottom: 8,
            borderLeft: `3px solid ${colors.color}`
          }}>
            <div style={{ minWidth: 140 }}>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{item.comp}</div>
              <span style={{
                display: 'inline-block', marginTop: 4, padding: '2px 7px',
                borderRadius: 4, fontSize: 10, fontFamily: 'var(--mono)',
                background: colors.bg, color: colors.color
              }}>{item.level}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, flex: 1, paddingTop: 2 }}>
              {item.desc}
            </div>
          </div>
        );
      })}

      <div style={{ marginTop: 20, padding: '12px 14px', background: 'rgba(242,107,107,.06)', borderRadius: 6, border: '1px solid rgba(242,107,107,.2)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#f26b6b', marginBottom: 4 }}>
          <i className="ti ti-alert-triangle" style={{ fontSize: 13, marginRight: 6 }} />
          Upgrade path note
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
          Changes to <code style={{ fontFamily: 'var(--mono)', background: 'var(--surface)', padding: '1px 5px', borderRadius: 3 }}>db_init_config.json</code> only apply on fresh ETS install or DB re-initialization.
          Existing environments need a migration to pick up Paytable-17 through Paytable-26.
        </div>
      </div>
    </div>
  );
}
