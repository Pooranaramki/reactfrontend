import { Link, NavLink } from 'react-router-dom'
import { useAuth } from './useAuth'

function Header() {
  const { user, signOut } = useAuth()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Goodfinds home">
          <span className="brand-mark" aria-hidden="true">g</span>
          <span>goodfinds<span className="brand-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/about">Our story</NavLink>
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="account-label">
                <span className="account-dot" />
                {user.role}
              </span>
              <button className="button button-outline button-small" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="sign-in-link" to="/support">Sign in</Link>
              <Link className="button button-dark button-small" to="/register">
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header