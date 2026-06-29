import React from 'react'

const STAGE_COLORS = {
  Planning: { bg: '#ede9fe', color: '#5b21b6' },
  Execution: { bg: '#dbeafe', color: '#1d4ed8' },
  'On hold': { bg: '#fef3c7', color: '#92400e' },
  Completed: { bg: '#d1fae5', color: '#065f46' },
}

const AVATARS = [
  'https://i.pravatar.cc/150?img=47',
  'https://i.pravatar.cc/150?img=32',
  'https://i.pravatar.cc/150?img=15',
]

function StageBadge({ stage }) {
  const s = STAGE_COLORS[stage] || { bg: '#f3f4f6', color: '#374151' }
  return (
    <span style={{
      background: s.bg, color: s.color, fontSize: 12, fontWeight: 500,
      padding: '2px 10px', borderRadius: 20, display: 'inline-block',
    }}>{stage}</span>
  )
}

function StatusBadge({ status }) {
  if (!status) return null
  const isRisk = status === 'at-risk'
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
      background: isRisk ? '#fee2e2' : '#d1fae5',
      color: isRisk ? '#991b1b' : '#065f46',
      display: 'flex', alignItems: 'center', gap: 4,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: isRisk ? '#ef4444' : '#10b981', display: 'inline-block' }} />
      {isRisk ? 'At risk' : 'On track'}
    </span>
  )
}

function ProgressBar({ progress, stage }) {
  const color = stage === 'Completed' ? '#8b5cf6' : stage === 'On hold' ? '#f59e0b' : '#7c3aed'
  return (
    <div style={{ margin: '8px 0 4px' }}>
      <div style={{ background: '#e5e7eb', borderRadius: 4, height: 5 }}>
        <div style={{ width: `${progress}%`, height: 5, borderRadius: 4, background: progress === 0 ? 'transparent' : color }} />
      </div>
      <div style={{ textAlign: 'right', fontSize: 12, color: '#6b7280', marginTop: 3 }}>{progress}%</div>
    </div>
  )
}

function AvatarGroup() {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {AVATARS.map((url, i) => (
        <img key={i} src={url} alt="avatar" style={{
          width: 22, height: 22, borderRadius: '50%',
          border: '2px solid white', marginLeft: i === 0 ? 0 : -6, objectFit: 'cover',
        }} />
      ))}
      <span style={{ fontSize: 11, color: '#6b7280', marginLeft: 4 }}>+1</span>
    </div>
  )
}

export default function ProjectCard({ project, onClick, onDelete }) {
  return (
    <div style={{
      background: 'white', borderRadius: 12, border: '1px solid #e5e7eb',
      padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 6,
      cursor: 'pointer', transition: 'box-shadow 0.15s',
      position: 'relative', // Added relative layout context
    }}
      onClick={onClick}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      {/* Absolute Corner Delete Button */}
      <button
        onClick={e => { e.stopPropagation(); e.preventDefault(); onDelete(project.id) }}
        style={{ 
          position: 'absolute', top: 12, right: 12,
          background: '#fef2f2', border: 'none', cursor: 'pointer', 
          color: '#ef4444', fontSize: 10, width: 20, height: 20,
          borderRadius: '50%', display: 'flex', alignItems: 'center', 
          justifyContent: 'center', fontWeight: 700, transition: 'all 0.2s'
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
        onMouseLeave={e => e.currentTarget.style.background = '#fef2f2'}
        title="Delete project"
      >✕</button>

      {/* Header Info (padded on the right side to prevent text overlapping the button) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingRight: 20 }}>
        <div>
          <p style={{ fontWeight: 500, fontSize: 14, color: '#374151', marginBottom: 4 }}>{project.name}</p>
          <p style={{ fontSize: 12, color: '#9ca3af' }}>{project.lead} — {project.company}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <StatusBadge status={project.status} />
          <span style={{ fontSize: 12, color: '#9ca3af' }}>{project.code}</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
        <span style={{ fontSize: 12, color: '#9ca3af' }}>Stage</span>
        <StageBadge stage={project.stage} />
      </div>

      <ProgressBar progress={project.progress} stage={project.stage} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
        <span style={{ fontSize: 12, color: '#9ca3af' }}>{project.activity}</span>
        <AvatarGroup />
       </div>
       </div>
  )
}