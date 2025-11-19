import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isOnboarding = location.pathname === '/onboarding'

  // Don't show sidebar on onboarding page
  if (isOnboarding) {
    return <div className="layout-simple">{children}</div>
  }

  const navItems = [
    { path: '/dashboard', label: 'Mood Timeline', icon: '📈', exact: true },
    { path: '/mood', label: 'Daily Check-in', icon: '💓' },
    { path: '/chat', label: 'Chat Support', icon: '💬' },
    { path: '/survey', label: 'Assessments', icon: '📋' },
    { path: '/journal', label: 'Journal', icon: '📔' },
    { path: '/breathing', label: 'Breathing', icon: '🧘' },
    { path: '/insights', label: 'Insights', icon: '📊' },
    { path: '/settings', label: 'Settings', icon: '⚙️' },
  ]

  const isActive = (path: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === path || (path === '/dashboard' && location.pathname === '/')
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="logo">
            <div className="logo-icon">💜</div>
            <div className="logo-text">
              <div className="logo-title">EmotionPulse</div>
              <div className="logo-tagline">Your Mental Wellness Companion</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-title">NAVIGATION</div>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive(item.path, item.exact) ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="sidebar-support">
          <div className="support-icon">💜</div>
          <div className="support-text">
            <div className="support-title">Mental health support</div>
            <div className="support-subtitle">Crisis? Call 988</div>
          </div>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  )
}

