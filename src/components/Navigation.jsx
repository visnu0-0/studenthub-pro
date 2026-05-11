import '../styles/Navigation.css'

function Navigation({ activeTab, setActiveTab, user, onSignOut }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="navbar-logo">
            <span className="logo-icon">�</span>
            <span className="logo-text">studenthubpro</span>
          </div>
          {user && (
            <div className="navbar-user">
              <span className="user-name">{user.name}</span>
              <button onClick={onSignOut} className="user-signout">Sign Out</button>
            </div>
          )}
        </div>
        <ul className="nav-menu">
          <li className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('profile')} className="nav-link">
              👤 Profile
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'cgpa' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('cgpa')} className="nav-link">
              📊 CGPA
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'vault' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('vault')} className="nav-link">
              🔐 Vault
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'marks' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('marks')} className="nav-link">
              📝 Marks
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
