import React from 'react';
import { COMPONENTS } from '../data/reports';

const s = {
  sidebar: { background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', width: 220, minHeight: '100vh' },
  logo: { padding: '20px 16px 16px', borderBottom: '1px solid var(--border)' },
  logoTitle: { fontSize: 15, fontWeight: 700, letterSpacing: '.02em', color: 'var(--text)' },
  logoSub: { fontSize: 11, color: 'var(--muted)', marginTop: 2, fontFamily: 'var(--mono)' },
  navSection: { padding: '12px 0' },
  navLabel: { fontSize: 10, fontWeight: 600, letterSpacing: '.1em', color: 'var(--muted)', padding: '0 16px 6px', textTransform: 'uppercase', display: 'block' },
  navItem: (active) => ({ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 16px', cursor: 'pointer', fontSize: 13, color: active ? 'var(--accent)' : 'var(--muted)', borderLeft: `2px solid ${active ? 'var(--accent)' : 'transparent'}`, background: active ? 'rgba(79,142,247,.06)' : 'transparent', transition: 'all .15s' }),
  dropItem: (active) => ({ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 8px', cursor: 'pointer', fontSize: 12, color: active ? 'var(--accent)' : 'var(--muted)', borderRadius: 4, margin: '1px 8px 1px 28px', background: active ? 'rgba(79,142,247,.12)' : 'transparent' }),
  bottom: { marginTop: 'auto', borderTop: '1px solid var(--border)', padding: '12px 0' }
};

export default function Sidebar({ reports, currentComp, currentDrop, onSelectComp, onSelectDrop }) {
  return (
    <aside style={s.sidebar}>
      <div style={s.logo}>
        <div style={s.logoTitle}>ETG QA Hub</div>
        <div style={s.logoSub}>Diff Analysis Dashboard</div>
      </div>

      <div style={s.navSection}>
        <span style={s.navLabel}>Components</span>
        {COMPONENTS.map(comp => {
          const drops = reports[comp.key] ? Object.keys(reports[comp.key]) : [];
          const isActive = currentComp === comp.key && !currentDrop;
          return (
            <React.Fragment key={comp.key}>
              <div style={s.navItem(isActive)} onClick={() => onSelectComp(comp.key)}>
                <i className={`ti ${comp.icon}`} style={{ fontSize: 15 }} />
                {comp.label}
                {drops.length > 0 && (
                  <span style={{ marginLeft: 'auto', fontSize: 10, background: 'rgba(79,142,247,.15)', color: 'var(--accent)', padding: '1px 6px', borderRadius: 10 }}>
                    {drops.length}
                  </span>
                )}
              </div>
              {comp.key === currentComp && drops.map(drop => (
                <div key={drop} style={s.dropItem(currentDrop === drop)} onClick={() => onSelectDrop(drop)}>
                  <i className="ti ti-git-compare" style={{ fontSize: 12 }} />
                  Drop {drop.replace('-', ' → ')}
                </div>
              ))}
            </React.Fragment>
          );
        })}
      </div>

      <div style={s.bottom}>
        <div style={s.navItem(false)} onClick={() => window.open('https://github.com', '_blank')}>
          <i className="ti ti-brand-github" style={{ fontSize: 15 }} />
          GitHub repo
        </div>
      </div>
    </aside>
  );
}
