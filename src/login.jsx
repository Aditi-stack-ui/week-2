import { useState } from 'react';
import sideLogo from './assets/side-logo.png';
import logo from './assets/logo.png.png'; // Import your actual logo asset here

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);

  const handleLoginSubmit = (e) => {
  e.preventDefault();
  let valid = true;

  if (email !== 'nikitaaditi@gmail.com') {
    setEmailErr(true);
    valid = false;
  } else {
    setEmailErr(false);
  }

  if (password !== '@098765') {
    setPassErr(true);
    valid = false;
  } else {
    setPassErr(false);
  }

  if (valid) onLogin();
};

  return (
    <div style={{
      display: 'flex', 
      height: '100vh', 
      width: '100vw',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      margin: 0, 
      padding: 0,
      backgroundColor: '#fff',
      overflow: 'hidden'
    }}>

      {/* Left Column — 50% Width Split Panel matching image_e5e299.png */}
      <div style={{
        flex: 1, 
        width: '50%',
        background: '#090916', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <img 
          src={sideLogo} 
          alt="Stack Graphic" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }} 
        />
      </div>

      {/* Right Column — 50% Width Form Panel matching image_e5e299.png */}
      <div style={{
        flex: 1,
        width: '50%',
        background: '#fff',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '40px 60px',
      }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <form onSubmit={handleLoginSubmit}>

            {/* Using your actual logo image asset directly */}
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <img 
                src={logo} 
                alt="Logo" 
                style={{
                  width: '24px', // Perfect size scaling matching image_e5e299.png
                  height: 'auto',
                  display: 'inline-block'
                }} 
              />
            </div>

            {/* Header Text */}
            <h2 style={{
              textAlign: 'center', 
              fontSize: 32, 
              fontWeight: 700,
              color: '#111827', 
              marginBottom: 36,
              letterSpacing: '-0.02em'
            }}>Welcome Back!!</h2>

            {/* Email Input Field */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6, fontWeight: 500 }}>
                First Name
              </label>
              <input
                type="text"
                placeholder="olivia@untitledui.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  width: '100%', 
                  padding: '10px 14px',
                  border: '1.5px solid #d1d5db', 
                  borderRadius: 8,
                  fontSize: 14, 
                  color: '#111827', 
                  outline: 'none', 
                  background: '#fff',
                  boxSizing: 'border-box'
                }} 
              />
              {emailErr && <span style={{ fontSize: 11, color: '#ef4444', marginTop: 4, display: 'block' }}>Invalid email. Use nikitaaditi@gmail.com</span>}
            </div>

            {/* Password Input Field */}
            <div style={{ marginBottom: 6 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6, fontWeight: 500 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="olivia@untitledui.com"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{
                    width: '100%', 
                    padding: '10px 44px 10px 14px',
                    border: '1.5px solid #d1d5db', 
                    borderRadius: 8,
                    fontSize: 14, 
                    color: '#111827', 
                    outline: 'none', 
                    background: '#fff',
                    boxSizing: 'border-box'
                  }} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPass(!showPass)} 
                  style={{
                    position: 'absolute', 
                    right: 14, 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    color: '#9ca3af', 
                    fontSize: 15,
                    padding: 0
                  }}
                >
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            {passErr && <span style={{ fontSize: 11, color: '#ef4444', marginTop: 4, display: 'block' }}>Wrong password.</span>}
            </div>

            {/* Forgot Password Link */}
            <div style={{ textAlign: 'right', marginBottom: 28 }}>
              <a href="#" style={{ fontSize: 12, color: '#7c3aed', textDecoration: 'none', fontWeight: 500 }}>Forgot Password?</a>
            </div>

            {/* Submit Action Button */}
            <button 
              type="submit" 
              style={{
                width: '100%', 
                padding: '12px',
                background: '#7c3aed', 
                color: '#fff',
                border: 'none', 
                borderRadius: 8,
                fontSize: 14, 
                fontWeight: 600, 
                cursor: 'pointer',
                boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
              }}
            >
              Login Now
            </button>

          </form>
        </div>
      </div>

    </div>
  );
}