import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuthStore } from './stores/authStore'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Onboarding from './pages/onboarding/Onboarding'

// Layouts
import EmployeeLayout from './components/layout/EmployeeLayout'
import RecruiterLayout from './components/layout/RecruiterLayout'
import AdminLayout from './components/layout/AdminLayout'

// Employee Pages
import EmployeeDashboard from './pages/employee/Dashboard'
import EmployeeJobs from './pages/employee/Jobs'
import EmployeeMyReferrals from './pages/employee/MyReferrals'
import EmployeeRefer from './pages/employee/Refer'
import EmployeeLeaderboard from './pages/employee/Leaderboard'

// Recruiter Pages
import RecruiterDashboard from './pages/recruiter/Dashboard'
import RecruiterCandidates from './pages/recruiter/Candidates'
import RecruiterAgenda from './pages/recruiter/Agenda'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminAnalytics from './pages/admin/Analytics'
import AdminJobs from './pages/admin/Jobs'
import AdminEngagement from './pages/admin/Engagement'
import AdminRewards from './pages/admin/Rewards'
import AdminSettings from './pages/admin/Settings'

// Candidate Pages (public)
import CandidateApply from './pages/candidate/Apply'
import CandidateStatus from './pages/candidate/Status'

// Helper to get home route based on role
function getHomeRoute(role?: string): string {
  switch (role) {
    case 'admin':
      return '/admin/dashboard'
    case 'recruiter':
      return '/recruiter/dashboard'
    default:
      return '/employee/dashboard'
  }
}

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function OnboardingRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!user?.onboardingCompleted) return <Navigate to="/onboarding" replace />

  return <>{children}</>
}

// Role-based route guards
function EmployeeRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!user?.onboardingCompleted) return <Navigate to="/onboarding" replace />
  // Employees can access their space
  if (user?.role === 'employee') return <>{children}</>
  // Redirect other roles to their home
  return <Navigate to={getHomeRoute(user?.role)} replace />
}

function RecruiterRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!user?.onboardingCompleted) return <Navigate to="/onboarding" replace />
  // Only recruiters can access
  if (user?.role === 'recruiter') return <>{children}</>
  // Redirect other roles to their home
  return <Navigate to={getHomeRoute(user?.role)} replace />
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!user?.onboardingCompleted) return <Navigate to="/onboarding" replace />
  // Only admins can access
  if (user?.role === 'admin') return <>{children}</>
  // Redirect other roles to their home
  return <Navigate to={getHomeRoute(user?.role)} replace />
}

export default function App() {
  const { isAuthenticated, user } = useAuthStore()

  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={
          isAuthenticated
            ? <Navigate to={user?.onboardingCompleted ? getHomeRoute(user?.role) : "/onboarding"} replace />
            : <Login />
        } />
        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/onboarding" replace /> : <Register />
        } />

        {/* Onboarding */}
        <Route path="/onboarding" element={
          <PrivateRoute>
            {user?.onboardingCompleted
              ? <Navigate to={getHomeRoute(user?.role)} replace />
              : <Onboarding />}
          </PrivateRoute>
        } />

        {/* Public candidate routes (no auth required) */}
        <Route path="/apply/:referralId?" element={<CandidateApply />} />
        <Route path="/application-status/:applicationId?" element={<CandidateStatus />} />

        {/* Employee routes */}
        <Route path="/employee" element={
          <EmployeeRoute>
            <EmployeeLayout />
          </EmployeeRoute>
        }>
          <Route index element={<Navigate to="/employee/dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route path="jobs" element={<EmployeeJobs />} />
          <Route path="my-referrals" element={<EmployeeMyReferrals />} />
          <Route path="refer/:jobId?" element={<EmployeeRefer />} />
          <Route path="leaderboard" element={<EmployeeLeaderboard />} />
        </Route>

        {/* Recruiter routes */}
        <Route path="/recruiter" element={
          <RecruiterRoute>
            <RecruiterLayout />
          </RecruiterRoute>
        }>
          <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
          <Route path="dashboard" element={<RecruiterDashboard />} />
          <Route path="candidates" element={<RecruiterCandidates />} />
          <Route path="candidates/:id" element={<RecruiterCandidates />} />
          <Route path="agenda" element={<RecruiterAgenda />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="engagement" element={<AdminEngagement />} />
          <Route path="rewards" element={<AdminRewards />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Root redirect based on role */}
        <Route path="/" element={
          isAuthenticated
            ? <Navigate to={getHomeRoute(user?.role)} replace />
            : <Navigate to="/login" replace />
        } />

        {/* Legacy routes redirect */}
        <Route path="/dashboard" element={<Navigate to="/employee/dashboard" replace />} />
        <Route path="/jobs" element={<Navigate to="/employee/jobs" replace />} />
        <Route path="/refer/*" element={<Navigate to="/employee/refer" replace />} />
        <Route path="/my-referrals" element={<Navigate to="/employee/my-referrals" replace />} />
        <Route path="/leaderboard" element={<Navigate to="/employee/leaderboard" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
