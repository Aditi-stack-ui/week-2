import { useState } from 'react'
import Sidebar from './Sidebar'
import ProjectCard from './ProjectCard'
import CreateProjectModal, { EMPTY_FORM } from './Form'

const MAX_PROJECTS = 5
const COMPANY_NAME = 'KIET Group'
const DEFAULT_LEAD = 'Aditi'
const AVATAR_URL = 'https://i.pravatar.cc/150?img=47'

const INITIAL_PROJECTS = [
  { id: 1, name: 'CafeDelight', lead: DEFAULT_LEAD, company: COMPANY_NAME, stage: 'Completed', progress: 100, status: null, activity: 'Last activity 2 days ago', code: 'P-01' },
  { id: 2, name: 'IoT Temperature Monitor', lead: DEFAULT_LEAD, company: COMPANY_NAME, stage: 'Completed', progress: 85, status: 'on-track', activity: 'Last activity 5 days ago', code: 'P-02' },
]

export default function Dashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState('projects')
  const [activeTab, setActiveTab] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [step, setStep] = useState(1)
  const [sortBy, setSortBy] = useState('')
  const [filterStage, setFilterStage] = useState('')
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('projects')
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS
  })
  const [lastCreatedProject, setLastCreatedProject] = useState(null)
  const [viewedProject, setViewedProject] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)

  const tabs = [
    { key: 'all', label: 'All', count: projects.length },
    { key: 'active', label: 'Active', count: projects.filter(p => p.stage !== 'Completed' && p.stage !== 'On hold').length },
    { key: 'on-hold', label: 'On hold', count: projects.filter(p => p.stage === 'On hold').length },
    { key: 'completed', label: 'Completed', count: projects.filter(p => p.stage === 'Completed').length },
  ]

  let filtered = projects.filter(p => {
    if (activeTab === 'active') return p.stage !== 'Completed' && p.stage !== 'On hold'
    if (activeTab === 'on-hold') return p.stage === 'On hold'
    if (activeTab === 'completed') return p.stage === 'Completed'
    return true
  })
  if (filterStage) filtered = filtered.filter(p => p.stage === filterStage)
  if (sortBy === 'name-az') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'name-za') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))
  if (sortBy === 'progress-high') filtered = [...filtered].sort((a, b) => b.progress - a.progress)
  if (sortBy === 'progress-low') filtered = [...filtered].sort((a, b) => a.progress - b.progress)

  const handleDeleteProject = (id) => {
    const updated = projects.filter(p => p.id !== id)
    setProjects(updated)
    localStorage.setItem('projects', JSON.stringify(updated))
  }

  const handleCreateProjectSubmit = () => {
    if (projects.length >= MAX_PROJECTS) {
      alert(`Project limit of ${MAX_PROJECTS} reached! Please log in again.`)
      onLogout()
      return
    }
    const nextIndex = projects.length + 1
    const newProject = {
      id: nextIndex,
      name: form.projectName || 'Untitled Project',
      lead: form.manager || DEFAULT_LEAD,
      company: COMPANY_NAME,
      stage: form.progress === 100 ? 'Completed' : form.progress >= 50 ? 'Execution' : 'Planning',
      progress: form.progress || 0,
      status: form.progress === 100 ? null : 'on-track',
      activity: 'Created just now',
      code: `P-0${nextIndex}`
    }
    const updated = [...projects, newProject]
    setProjects(updated)
    localStorage.setItem('projects', JSON.stringify(updated))
    setLastCreatedProject(newProject)
    setShowModal(false)
    setShowSuccess(true)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#f9fafb' }}>

      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div style={{ marginLeft: 72, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Topbar */}
        <div style={{
          background: 'white', borderBottom: '1px solid #e5e7eb',
          padding: '12px 24px', display: 'flex',
          alignItems: 'center', justifyContent: 'flex-end',
          position: 'sticky', top: 0, zIndex: 9,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <svg width="20" height="20" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <svg width="20" height="20" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            <img src={AVATAR_URL} alt="profile" style={{
              width: 36, height: 36, borderRadius: '50%', objectFit: 'cover',
              cursor: 'pointer', border: '2px solid #e5e7eb'
            }} />
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: '28px 28px', flex: 1, overflowY: 'auto' }}>
          {viewedProject ? (
            <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 28 }}>
              <button onClick={() => setViewedProject(null)}
                style={{ background: 'none', border: 'none', color: '#7c3aed', cursor: 'pointer', fontWeight: 600, fontSize: 13, marginBottom: 16 }}>
                ← Back to Project Gallery
              </button>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: 0 }}>{viewedProject.name}</h1>
                <span style={{ fontSize: 14, color: '#9ca3af' }}>{viewedProject.code}</span>
              </div>
              <p style={{ fontSize: 14, color: '#4b5563', marginBottom: 20 }}>
                Managed by <strong>{viewedProject.lead}</strong> at <strong>{viewedProject.company}</strong>
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#f9fafb', padding: '12px 16px', borderRadius: 8, marginBottom: 20 }}>
                <span style={{ fontSize: 13, color: '#6b7280' }}>Stage:</span>
                <span style={{
                  fontSize: 12, fontWeight: 500, padding: '2px 10px', borderRadius: 20, display: 'inline-block',
                  background: viewedProject.stage === 'Completed' ? '#d1fae5' : '#ede9fe',
                  color: viewedProject.stage === 'Completed' ? '#065f46' : '#5b21b6',
                }}>{viewedProject.stage}</span>
              </div>
              <div style={{ maxWidth: 320, marginBottom: 16 }}>
                <span style={{ fontSize: 13, color: '#4b5563', fontWeight: 500 }}>Progress:</span>
                <div style={{ margin: '8px 0 4px' }}>
                  <div style={{ background: '#e5e7eb', borderRadius: 4, height: 5 }}>
                    <div style={{ width: `${viewedProject.progress}%`, height: 5, borderRadius: 4, background: '#7c3aed' }} />
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 12, color: '#6b7280', marginTop: 3 }}>{viewedProject.progress}%</div>
                </div>
              </div>
              <span style={{ fontSize: 12, color: '#9ca3af' }}>{viewedProject.activity}</span>
            </div>
          ) : (
            <>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Projects</h1>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 20 }}>{projects.length} total projects</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {tabs.map(tab => (
                    <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                      padding: '6px 14px', borderRadius: 20, border: '1px solid',
                      borderColor: activeTab === tab.key ? '#7c3aed' : 'transparent',
                      background: activeTab === tab.key ? '#ede9fe' : 'transparent',
                      color: activeTab === tab.key ? '#7c3aed' : '#6b7280',
                      fontSize: 13, fontWeight: 500, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                      {tab.label}
                      <span style={{
                        background: activeTab === tab.key ? '#7c3aed' : '#e5e7eb',
                        color: activeTab === tab.key ? 'white' : '#6b7280',
                        borderRadius: 10, fontSize: 11, padding: '1px 6px', fontWeight: 600,
                      }}>{tab.count}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                    padding: '7px 14px', borderRadius: 8, border: '1px solid #e5e7eb',
                    background: 'white', color: '#374151', fontSize: 13, cursor: 'pointer', outline: 'none'
                  }}>
                    <option value="">↕ Sort</option>
                    <option value="name-az">Name A→Z</option>
                    <option value="name-za">Name Z→A</option>
                    <option value="progress-high">Progress High→Low</option>
                    <option value="progress-low">Progress Low→High</option>
                  </select>

                  <select value={filterStage} onChange={e => setFilterStage(e.target.value)} style={{
                    padding: '7px 14px', borderRadius: 8, border: '1px solid #e5e7eb',
                    background: 'white', color: '#374151', fontSize: 13, cursor: 'pointer', outline: 'none'
                  }}>
                    <option value="">≡ Filter Stage</option>
                    <option value="Planning">Planning</option>
                    <option value="Execution">Execution</option>
                    <option value="On hold">On hold</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button onClick={() => { setShowModal(true); setStep(1) }} style={{
                    padding: '7px 16px', borderRadius: 8, border: 'none', background: '#7c3aed',
                    color: 'white', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 6,
                  }}>+ Create</button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {filtered.map(p => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    onClick={() => setViewedProject(p)}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {showModal && (
        <CreateProjectModal
          step={step} setStep={setStep}
          form={form} setForm={setForm}
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateProjectSubmit}
        />
      )}

      {showSuccess && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', borderRadius: 16, width: 340, padding: '32px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: '#059669' }}>✓</div>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Project created successfully</h2>
            <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>The project has been created and assigned to the selected Project Manager and POC.</p>
            <div style={{ display: 'flex', gap: 12, width: '100%', marginTop: 8 }}>
              <button onClick={() => { setShowSuccess(false); setForm(EMPTY_FORM) }} style={{
                flex: 1, padding: '10px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white',
                fontSize: 14, fontWeight: 500, cursor: 'pointer', color: '#374151',
              }}>Done</button>
              <button onClick={() => { setShowSuccess(false); setViewedProject(lastCreatedProject); setForm(EMPTY_FORM) }} style={{
                flex: 1, padding: '10px', borderRadius: 8, border: 'none', background: '#7c3aed',
                fontSize: 14, fontWeight: 600, cursor: 'pointer', color: 'white',
              }}>View Project</button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}