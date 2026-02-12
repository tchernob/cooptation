import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import {
  LayoutDashboard,
  BarChart3,
  Briefcase,
  Users,
  Gift,
  Settings,
  ChevronLeft,
  Shield,
  LogOut,
  TrendingUp,
} from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useAuthStore } from '../../stores/authStore'

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin/jobs', icon: Briefcase, label: 'Gestion Offres' },
  { to: '/admin/engagement', icon: Users, label: 'Engagement' },
  { to: '/admin/rewards', icon: Gift, label: 'Récompenses' },
  { to: '/admin/settings', icon: Settings, label: 'Paramètres' },
]

export default function AdminSidebar() {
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
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className={clsx(
          'fixed top-0 left-0 h-full bg-gradient-to-b from-indigo-950 to-slate-900 z-50',
          'flex flex-col',
          'transform transition-transform lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-indigo-800/50">
          <AnimatePresence mode="wait">
            {sidebarOpen ? (
              <motion.div
                key="full-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-lg text-white">
                    Coopt
                  </span>
                  <span className="text-xs text-indigo-300 block -mt-1">Administration</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mini-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto"
              >
                <Shield className="w-5 h-5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={toggleSidebar}
            className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg hover:bg-indigo-800/50 transition-colors"
          >
            <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }}>
              <ChevronLeft className="w-5 h-5 text-indigo-300" />
            </motion.div>
          </button>
        </div>

        {/* User card */}
        {user && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 border-b border-indigo-800/50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-indigo-300 truncate">{user.jobTitle || 'Administrateur'}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* KPI Summary */}
        {sidebarOpen && (
          <div className="p-4 border-b border-indigo-800/50">
            <div className="bg-indigo-900/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-xs font-medium text-indigo-200">Ce mois</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xl font-bold text-white">147</p>
                  <p className="text-[10px] text-indigo-300">Cooptations</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-green-400">23</p>
                  <p className="text-[10px] text-indigo-300">Embauchés</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-amber-400">15.6%</p>
                  <p className="text-[10px] text-indigo-300">Conversion</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/admin/dashboard' && location.pathname.startsWith(item.to))

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  'hover:bg-indigo-800/50',
                  isActive && 'bg-indigo-500/30 text-white hover:bg-indigo-500/40',
                  !isActive && 'text-indigo-300',
                  !sidebarOpen && 'justify-center'
                )}
              >
                <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-indigo-300')} />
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
        <div className="p-3 border-t border-indigo-800/50">
          <button
            onClick={logout}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors w-full',
              'text-indigo-300 hover:bg-red-500/20 hover:text-red-400',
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
