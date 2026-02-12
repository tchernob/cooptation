import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import {
  LayoutDashboard,
  Users,
  Calendar,
  ChevronLeft,
  UserCheck,
  LogOut,
  Bell,
} from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useAuthStore } from '../../stores/authStore'

const navItems = [
  { to: '/recruiter/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/recruiter/candidates', icon: Users, label: 'Candidats' },
  { to: '/recruiter/agenda', icon: Calendar, label: 'Agenda' },
]

export default function RecruiterSidebar() {
  const { sidebarOpen, toggleSidebar } = useUiStore()
  const { user, logout } = useAuthStore()
  const location = useLocation()

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 80 }}
        className={clsx(
          'fixed top-0 left-0 h-full bg-slate-900 z-50',
          'flex flex-col',
          'transform transition-transform lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700">
          <AnimatePresence mode="wait">
            {sidebarOpen ? (
              <motion.div
                key="full-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-lg text-white">
                    Coopt
                  </span>
                  <span className="text-xs text-slate-400 block -mt-1">Recruteur</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mini-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto"
              >
                <UserCheck className="w-5 h-5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={toggleSidebar}
            className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg hover:bg-slate-800 transition-colors"
          >
            <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }}>
              <ChevronLeft className="w-5 h-5 text-slate-400" />
            </motion.div>
          </button>
        </div>

        {/* User card */}
        {user && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 border-b border-slate-700"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-slate-400 truncate">{user.jobTitle || 'Recruteur'}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick stats */}
        {sidebarOpen && (
          <div className="p-4 border-b border-slate-700">
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-xs text-slate-400">À traiter</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-blue-400">3</p>
                <p className="text-xs text-slate-400">Aujourd'hui</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/recruiter/dashboard' && location.pathname.startsWith(item.to))

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  'hover:bg-slate-800',
                  isActive && 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30',
                  !isActive && 'text-slate-400',
                  !sidebarOpen && 'justify-center'
                )}
              >
                <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-blue-400')} />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom section */}
        <div className="p-3 border-t border-slate-700 space-y-1">
          <button
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors w-full',
              'text-slate-400 hover:bg-slate-800 hover:text-white',
              !sidebarOpen && 'justify-center'
            )}
          >
            <Bell className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Notifications</span>}
          </button>
          <button
            onClick={logout}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors w-full',
              'text-slate-400 hover:bg-red-500/20 hover:text-red-400',
              !sidebarOpen && 'justify-center'
            )}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Déconnexion</span>}
          </button>
        </div>
      </motion.aside>
    </>
  )
}
