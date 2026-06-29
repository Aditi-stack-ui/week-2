export const EMPTY_FORM = {
  projectName: '', industry: 'Design', service: 'Product Design',
  projectType: 'AI Enterprise Product', description: '',
  startDate: '2026-02-05', targetDate: '2026-02-05',
  poc: '', manager: '', showMilestone: false,
  milestoneName: '', milestoneDesc: '', progress: 0
}

export default function CreateProjectModal({ step, setStep, form, setForm, onClose, onSubmit }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: 'white', borderRadius: 16, width: 400, padding: '28px 28px 24px', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#9ca3af' }}>✕</button>
        <div style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid #7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed', fontSize: 20, marginBottom: 14 }}>+</div>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Create Project</h2>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
          {['Basic Details', 'Assign team', 'Milestone'].map((label, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: step >= i + 1 ? '#7c3aed' : '#e5e7eb', marginBottom: 4 }} />
              <span style={{ fontSize: 10, color: step === i + 1 ? '#7c3aed' : '#9ca3af' }}>{label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Project Name</label>
              <input value={form.projectName} onChange={e => setForm({ ...form, projectName: e.target.value })}
                placeholder="Enter project name"
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Industry</label>
              <select value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', background: 'white' }}>
                <option>Design</option><option>Technology</option><option>Finance</option><option>Healthcare</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Service</label>
              <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', background: 'white' }}>
                <option>Product Design</option><option>Web Development</option><option>Mobile App</option><option>AI/ML</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Project Type</label>
              <input value={form.projectType} onChange={e => setForm({ ...form, projectType: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Project Description</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Type more about this project" rows={3}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', resize: 'none' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Progress</label>
              <select value={form.progress} onChange={e => setForm({ ...form, progress: parseInt(e.target.value) })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', background: 'white' }}>
                <option value={0}>0% — Starting</option>
                <option value={25}>25% — Planning</option>
                <option value={50}>50% — Execution</option>
                <option value={100}>100% — Completed</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Start date</label>
                <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Target date</label>
                <input type="date" value={form.targetDate} onChange={e => setForm({ ...form, targetDate: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none' }} />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Point of Contact</label>
              <select value={form.poc} onChange={e => setForm({ ...form, poc: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', background: 'white', color: '#6b7280' }}>
                <option value="">Select Point of Contact</option>
                <option>Aditi</option><option>Rahul</option><option>Priya</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Project Manager</label>
              <select value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', background: 'white', color: '#6b7280' }}>
                <option value="">Select Project Manager</option>
                <option>Aditi</option><option>Rahul</option><option>Priya</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button onClick={() => setForm({ ...form, showMilestone: true })} style={{
              width: '100%', padding: '10px', borderRadius: 8, border: '1.5px dashed #d1d5db',
              background: 'white', fontSize: 13, color: '#6b7280', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>+ Add Milestone</button>
            {form.showMilestone && (
              <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 16, position: 'relative' }}>
                <button onClick={() => setForm({ ...form, showMilestone: false })}
                  style={{ position: 'absolute', top: 10, right: 12, background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: '#9ca3af' }}>✕</button>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Milestone Name</label>
                  <input value={form.milestoneName || ''} onChange={e => setForm({ ...form, milestoneName: e.target.value })}
                    placeholder="Discovery & Research"
                    style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>Description</label>
                  <textarea value={form.milestoneDesc || ''} onChange={e => setForm({ ...form, milestoneDesc: e.target.value })}
                    placeholder="Type milestone description here..." rows={3}
                    style={{ width: '100%', padding: '9px 12px', marginTop: 6, border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, outline: 'none', resize: 'none' }} />
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button onClick={() => step === 1 ? onClose() : setStep(step - 1)} style={{
            flex: 1, padding: '10px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white',
            fontSize: 14, fontWeight: 500, cursor: 'pointer', color: '#374151',
          }}>{step === 1 ? 'Cancel' : 'Previous'}</button>
          <button onClick={() => step < 3 ? setStep(step + 1) : onSubmit()} style={{
            flex: 1, padding: '10px', borderRadius: 8, border: 'none', background: '#7c3aed',
            fontSize: 14, fontWeight: 600, cursor: 'pointer', color: 'white',
          }}>{step === 3 ? 'Create' : 'Next'}</button>
        </div>
      </div>
    </div>
  )
}