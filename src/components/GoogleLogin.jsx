import '../styles/GoogleLogin.css'

function GoogleLogin({ onSignIn }) {
  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">🔐</span>
          <h1>Sign in to studenthubpro</h1>
          <p>Use your Google account to access your student dashboard instantly.</p>
        </div>
        <button className="google-button" onClick={onSignIn}>
          <span className="google-icon">G</span>
          Continue with Google
        </button>
        <p className="login-note">This is a demo login for studenthubpro. You can customize it for real Google OAuth later.</p>
      </div>
    </div>
  )
}

export default GoogleLogin
