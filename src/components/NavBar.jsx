import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { useApp } from '../context/AppContext'
import StatusDot from './StatusDot'

const navLinks = [
  { to: '/setup', label: 'Setup' },
  { to: '/chat', label: 'Chat' },
  { to: '/escalations', label: 'Escalations' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function NavBar() {
  const { pathname } = useLocation()
  const { ingestionStatus, pendingEscalations } = useApp()

  const dotStatus = ingestionStatus === 'done' ? 'active' : ingestionStatus === 'processing' ? 'processing' : 'inactive'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-14 flex items-center px-6">
      <div className="flex items-center gap-2 mr-8">
        <span className="text-lg font-bold text-indigo-600">HandbookBot</span>
      </div>
      <div className="flex items-center gap-1 flex-1">
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={clsx(
              'relative px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150',
              pathname === link.to
                ? 'text-indigo-600 bg-indigo-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            )}
          >
            {link.label}
            {link.to === '/escalations' && pendingEscalations > 0 && (
              <span className="ml-1 bg-amber-500 text-white text-xs rounded-full w-4 h-4 inline-flex items-center justify-center">
                {pendingEscalations}
              </span>
            )}
          </Link>
        ))}
      </div>
      <StatusDot status={dotStatus} label={ingestionStatus === 'done' ? 'Handbook indexed' : ingestionStatus === 'processing' ? 'Indexing...' : 'No handbook'} />
    </nav>
  )
}
