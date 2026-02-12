import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUiStore } from '../../stores/uiStore'
import EmployeeSidebar from './EmployeeSidebar'
import Header from './Header'

export default function EmployeeLayout() {
  const { sidebarOpen } = useUiStore()

  return (
    <div className="min-h-screen bg-slate-50">
      <EmployeeSidebar />

      <motion.div
        initial={false}
        animate={{ marginLeft: sidebarOpen ? 256 : 80 }}
        className="transition-all duration-300"
      >
        <Header />

        <main className="p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </motion.div>
    </div>
  )
}
