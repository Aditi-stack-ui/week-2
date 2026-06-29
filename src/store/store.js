import { configureStore } from '@reduxjs/toolkit'
import projectReducer from './projectSlice'
import authReducer from './authSlice'

const store = configureStore({
  reducer: {
    projects: projectReducer,
    auth: authReducer,
  }
})

export default store