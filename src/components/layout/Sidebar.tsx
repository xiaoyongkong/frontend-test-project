import { Flame, Layers, Library, Microscope, PanelLeftClose, PanelLeftOpen, Power } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { useTranslation } from 'react-i18next'
import { useGlobalDispatch, useGlobalState } from '@state/globalContext'
import { useAuth } from '@state/AuthContext'

const navItems = [
  { to: '/', icon: Layers, key: 'dashboard' },
  { to: '/missions', icon: Flame, key: 'missions' },
  { to: '/collections', icon: Library, key: 'collections' },
  { to: '/labs', icon: Microscope, key: 'labs' },
]

const Sidebar = () => {
  const { sidebarCollapsed } = useGlobalState()
  const dispatch = useGlobalDispatch()
  const { t } = useTranslation()
  const location = useLocation()
  const { user, logout } = useAuth()

  return (
    <aside className={clsx('sidebar sidebar--fixed', sidebarCollapsed && 'sidebar--collapsed')}>
      <button
        className="sidebar__toggle"
        onClick={() => dispatch({ type: 'toggle-sidebar' })}
        aria-label="Toggle menu"
      >
        {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
      </button>
      <div className="sidebar__brand">
        <div className="pulse-dot" />
        <span>Tidal Conservatory</span>
      </div>
      <nav className="sidebar__nav">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx('sidebar__link', isActive && 'sidebar__link--active')
              }
              aria-current={location.pathname === item.to ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{t(`nav.${item.key}`)}</span>
            </NavLink>
          )
        })}
      </nav>
      <div className="sidebar__footer">
        {!sidebarCollapsed && (
          <div className="sidebar__summary">
            <p>{t('sidebar.status')}</p>
            <small>{t('sidebar.beacons')}</small>
          </div>
        )}
        {user && (
          <div className={clsx('sidebar__user', sidebarCollapsed && 'sidebar__user--collapsed')}>
            {!sidebarCollapsed && <span>{user.name}</span>}
            <button className="sidebar__logout" type="button" onClick={() => logout()}>
              <Power size={14} />
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
