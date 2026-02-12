import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import {
  LayoutDashboard,
  Briefcase,
  Users,
  UserPlus,
  Trophy,
  Settings,
  ChevronLeft,
  Sparkles,
  UserCheck,
  BarChart3,
  Shield,
} from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useAuthStore } from '../../stores/authStore'
import { PointsBadge, LevelBadge } from '../ui/Badge'

const employeeNavItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/jobs', icon: Briefcase, label: 'Offres' },
  { to: '/refer', icon: UserPlus, label: 'Coopter' },
  { to: '/my-referrals', icon: Users, label: 'Mes cooptations' },
  { to: '/leaderboard', icon: Trophy, label: 'Classement' },
]

const recruiterNavItems = [
  { to: '/recruiter/candidates', icon: UserCheck, label: 'Candidats cooptés' },
]

const adminNavItems = [
  { to: '/admin/dashboard', icon: BarChart3, label: 'Dashboard Admin' },
]

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUiStore()
  const { user } = useAuthStore()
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
          'fixed top-0 left-0 h-full bg-white border-r border-slate-200 z-50',
          'flex flex-col',
          'transform transition-transform lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
          <AnimatePresence mode="wait">
            {sidebarOpen ? (
              <motion.div
                key="full-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-bold text-xl text-slate-900">
                  Coopt
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="mini-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center mx-auto"
              >
                <Sparkles className="w-5 h-5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={toggleSidebar}
            className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
          >
            <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }}>
              <ChevronLeft className="w-5 h-5 text-slate-500" />
            </motion.div>
          </button>
        </div>

        {/* User card */}
        {user && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 border-b border-slate-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-slate-500 truncate">{user.jobTitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <PointsBadge points={user.points} size="sm" />
              <LevelBadge level={user.level} size="sm" />
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {/* Employee nav */}
          {employeeNavItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/dashboard' && location.pathname.startsWith(item.to))

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  'hover:bg-slate-100',
                  isActive && 'bg-primary-50 text-primary-600 hover:bg-primary-100',
                  !isActive && 'text-slate-600',
                  !sidebarOpen && 'justify-center'
                )}
              >
                <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-primary-500')} />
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

          {/* Recruiter section */}
          {(user?.role === 'recruiter' || user?.role === 'admin') && (
            <>
              {sidebarOpen && (
                <div className="pt-4 pb-2">
                  <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Recruteur
                  </p>
                </div>
              )}
              {recruiterNavItems.map((item) => {
                const isActive = location.pathname.startsWith(item.to)
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                      'hover:bg-slate-100',
                      isActive && 'bg-primary-50 text-primary-600 hover:bg-primary-100',
                      !isActive && 'text-slate-600',
                      !sidebarOpen && 'justify-center'
                    )}
                  >
                    <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-primary-500')} />
                    {sidebarOpen && <span className="font-medium whitespace-nowrap">{item.label}</span>}
                  </NavLink>
                )
              })}
            </>
          )}

          {/* Admin section */}
          {user?.role === 'admin' && (
            <>
              {sidebarOpen && (
                <div className="pt-4 pb-2">
                  <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Admin
                  </p>
                </div>
              )}
              {adminNavItems.map((item) => {
                const isActive = location.pathname.startsWith(item.to)
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                      'hover:bg-slate-100',
                      isActive && 'bg-primary-50 text-primary-600 hover:bg-primary-100',
                      !isActive && 'text-slate-600',
                      !sidebarOpen && 'justify-center'
                    )}
                  >
                    <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-primary-500')} />
                    {sidebarOpen && <span className="font-medium whitespace-nowrap">{item.label}</span>}
                  </NavLink>
                )
              })}
            </>
          )}
        </nav>

        {/* Bottom section */}
        <div className="p-3 border-t border-slate-100">
          <NavLink
            to="/settings"
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors',
              'text-slate-600 hover:bg-slate-100',
              !sidebarOpen && 'justify-center'
            )}
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Paramètres</span>}
          </NavLink>
        </div>
      </motion.aside>
    </>
  )
}
