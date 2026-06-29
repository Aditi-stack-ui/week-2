import { createSlice } from '@reduxjs/toolkit'

const COMPANY_NAME = 'KIET Group'
const DEFAULT_LEAD = 'Aditi'

const INITIAL_PROJECTS = [
  { id: 1, name: 'CafeDelight', lead: DEFAULT_LEAD, company: COMPANY_NAME, stage: 'Completed', progress: 100, status: null, activity: 'Last activity 2 days ago', code: 'P-01' },
  { id: 2, name: 'IoT Temperature Monitor', lead: DEFAULT_LEAD, company: COMPANY_NAME, stage: 'Completed', progress: 85, status: 'on-track', activity: 'Last activity 5 days ago', code: 'P-02' },
]

const loadFromStorage = () => {
  const saved = localStorage.getItem('projects')
  return saved ? JSON.parse(saved) : INITIAL_PROJECTS
}

const saveToStorage = (projects) => {
  localStorage.setItem('projects', JSON.stringify(projects))
}

const projectSlice = createSlice({
  name: 'projects',
  initialState: {
    list: loadFromStorage(),
  },
  reducers: {
    addProject: (state, action) => {
      state.list.push(action.payload)
      saveToStorage(state.list)
    },
    deleteProject: (state, action) => {
      state.list = state.list.filter(p => p.id !== action.payload)
      saveToStorage(state.list)
    },
  }
})

export const { addProject, deleteProject } = projectSlice.actions
export default projectSlice.reducer