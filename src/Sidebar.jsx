import logoImg from './assets/logo.png.png'

const NAV_ITEMS = [
  { icon: '⊞', label: 'Dashboard', key: 'dashboard' },
  { icon: '◎', label: 'Leads', key: 'leads' },
  { icon: '▦', label: 'Projects', key: 'projects' },
  { icon: '◉', label: 'Team', key: 'team' },
  { icon: '☰', label: 'Doc', key: 'doc' },
]

export default function Sidebar({ activeNav, setActiveNav }) {
  return (
    <div style={{
      width: 72, background: 'white', borderRight: '1px solid #e5e7eb',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      paddingTop: 16, paddingBottom: 16, gap: 4,
      position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 10,
    }}>
      <img src={logoImg} alt="logo" style={{ width: 26, height: 26, borderRadius: 8, marginBottom: 20, objectFit: 'cover' }} />

      {NAV_ITEMS.map(item => (
        <button key={item.key} onClick={() => setActiveNav(item.key)} style={{
          width: 48, height: 48, borderRadius: 10, border: 'none',
          background: activeNav === item.key ? '#ede9fe' : 'transparent',
          color: activeNav === item.key ? '#7c3aed' : '#9ca3af',
          cursor: 'pointer', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 2, fontSize: 18, transition: 'background 0.15s',
        }}>
          <span>{item.icon}</span>
          <span style={{ fontSize: 9, fontWeight: 500 }}>{item.label}</span>
        </button>
      ))}

      <div style={{ flex: 1 }} />
      <button style={{
        width: 48, height: 48, borderRadius: 10, border: 'none',
        background: 'transparent', color: '#9ca3af', cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 2, fontSize: 18,
      }}>
        <span>?</span>
        <span style={{ fontSize: 9, fontWeight: 500 }}>Help</span>
      </button>
    </div>
  )
}