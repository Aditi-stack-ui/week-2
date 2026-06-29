import { createSlice } from '@reduxjs/toolkit'

const VALID_EMAIL = 'nikitaaditi@gmail.com'
const VALID_PASSWORD = '@098765'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    loggedIn: false,
    error: null,
  },
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload
      if (email === VALID_EMAIL && password === VALID_PASSWORD) {
        state.loggedIn = true
        state.error = null
      } else {
        state.error = 'Invalid email or password'
      }
    },
    logout: (state) => {
      state.loggedIn = false
      state.error = null
    }
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer