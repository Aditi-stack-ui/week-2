import { useState } from 'react'
import Login from './login'
import Dashboard from './Dashboard'

const VALID_EMAIL = 'nikitaaditi@gmail.com'
const VALID_PASSWORD = '@098765'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  const handleLogout = () => {
    setLoggedIn(false)
  }

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />
  }

  return <Dashboard onLogout={handleLogout} />
}