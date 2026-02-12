import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { userQueries, generateId } from '../db/database.js'
import { generateToken, authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

interface User {
  id: string
  email: string
  password_hash: string
  first_name: string
  last_name: string
  department: string
  job_title: string
  location: string
  avatar: string | null
  onboarding_completed: number
  expertise_areas: string
  points: number
  level: number
  badges: string
  referral_count: number
  hired_count: number
  role: string
  created_at: string
  updated_at: string
}

function sanitizeUser(user: User) {
  const { password_hash, ...safeUser } = user
  return {
    ...safeUser,
    onboardingCompleted: !!user.onboarding_completed,
    expertiseAreas: JSON.parse(user.expertise_areas || '[]'),
    badges: JSON.parse(user.badges || '[]'),
    firstName: user.first_name,
    lastName: user.last_name,
    jobTitle: user.job_title,
    referralCount: user.referral_count,
    hiredCount: user.hired_count,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
  }
}

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, department, jobTitle, location = 'Paris' } = req.body

    // Validate required fields
    if (!email || !password || !firstName || !lastName || !department || !jobTitle) {
      return res.status(400).json({ message: 'Tous les champs sont requis' })
    }

    // Check if user exists
    const existingUser = userQueries.findByEmail.get(email)
    if (existingUser) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Create user
    const id = generateId()
    userQueries.create.run(id, email, passwordHash, firstName, lastName, department, jobTitle, location)

    // Get created user
    const user = userQueries.findById.get(id) as User

    // Generate token
    const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.status(201).json({
      user: sanitizeUser(user),
      token,
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({ message: 'Erreur lors de l\'inscription' })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' })
    }

    // Find user
    const user = userQueries.findByEmail.get(email) as User | undefined
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' })
    }

    // Generate token
    const token = generateToken({ id: user.id, email: user.email, role: user.role })

    res.json({
      user: sanitizeUser(user),
      token,
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Erreur lors de la connexion' })
  }
})

// Get current user
router.get('/me', authMiddleware, (req: AuthRequest, res) => {
  try {
    const user = userQueries.findById.get(req.user!.id) as User | undefined
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' })
    }

    res.json(sanitizeUser(user))
  } catch (error) {
    console.error('Get me error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
