import express from 'express'
import cors from 'cors'
import { initializeDatabase } from './db/database.js'

// Routes
import authRoutes from './routes/auth.js'
import jobsRoutes from './routes/jobs.js'
import referralsRoutes from './routes/referrals.js'
import employeesRoutes from './routes/employees.js'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Request logging in development
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`)
  next()
})

// Initialize database
try {
  initializeDatabase()
} catch (error) {
  console.error('Failed to initialize database:', error)
  process.exit(1)
}

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobsRoutes)
app.use('/api/referrals', referralsRoutes)
app.use('/api/employees', employeesRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' })
})

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err)
  res.status(500).json({ message: 'Erreur serveur interne' })
})

// Start server
app.listen(PORT, () => {
  console.log(`
🚀 Cooptation API Server running!

   Local:   http://localhost:${PORT}
   API:     http://localhost:${PORT}/api

   Endpoints:
   - POST   /api/auth/register
   - POST   /api/auth/login
   - GET    /api/auth/me
   - GET    /api/jobs
   - GET    /api/jobs/:id
   - GET    /api/referrals/mine
   - POST   /api/referrals
   - GET    /api/employees/leaderboard
   - POST   /api/employees/:id/onboarding
  `)
})

export default app
