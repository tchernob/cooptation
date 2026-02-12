import { Router } from 'express'
import { jobQueries, generateId } from '../db/database.js'
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  description: string
  requirements: string
  referral_bonus: number
  posted_at: string
  closes_at: string | null
  is_hot: number
  is_active: number
  matching_keywords: string
  created_at: string
  updated_at: string
}

function formatJob(job: Job) {
  return {
    id: job.id,
    title: job.title,
    department: job.department,
    location: job.location,
    type: job.type,
    description: job.description,
    requirements: JSON.parse(job.requirements || '[]'),
    referralBonus: job.referral_bonus,
    postedAt: job.posted_at,
    closesAt: job.closes_at,
    isHot: !!job.is_hot,
    isActive: !!job.is_active,
    matchingKeywords: JSON.parse(job.matching_keywords || '[]'),
    createdAt: job.created_at,
    updatedAt: job.updated_at,
  }
}

// Calculate match score based on user expertise
function calculateMatchScore(job: Job, userExpertise: string[]): number {
  if (!userExpertise.length) return 50 // Default score

  const jobKeywords = JSON.parse(job.matching_keywords || '[]') as string[]
  if (!jobKeywords.length) return 50

  // Simple matching algorithm
  const matches = jobKeywords.filter((keyword) =>
    userExpertise.some((exp) =>
      exp.toLowerCase().includes(keyword.toLowerCase()) ||
      keyword.toLowerCase().includes(exp.toLowerCase())
    )
  )

  const baseScore = (matches.length / jobKeywords.length) * 100
  return Math.min(Math.max(Math.round(baseScore), 20), 100)
}

// Get all jobs
router.get('/', authMiddleware, (req: AuthRequest, res) => {
  try {
    const jobs = jobQueries.findAll.all() as Job[]

    // Get user expertise for matching
    const userExpertise = (req.query.expertise as string || '').split(',').filter(Boolean)

    const formattedJobs = jobs.map((job) => ({
      ...formatJob(job),
      matchScore: calculateMatchScore(job, userExpertise),
    }))

    res.json(formattedJobs)
  } catch (error) {
    console.error('Get jobs error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get single job
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const job = jobQueries.findById.get(req.params.id) as Job | undefined

    if (!job) {
      return res.status(404).json({ message: 'Offre non trouvée' })
    }

    res.json(formatJob(job))
  } catch (error) {
    console.error('Get job error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Create job (admin only)
router.post('/', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const {
      title,
      department,
      location,
      type = 'CDI',
      description,
      requirements = [],
      referralBonus = 1000,
      isHot = false,
      matchingKeywords = [],
    } = req.body

    if (!title || !department || !location || !description) {
      return res.status(400).json({ message: 'Champs requis manquants' })
    }

    const id = generateId()
    jobQueries.create.run(
      id,
      title,
      department,
      location,
      type,
      description,
      JSON.stringify(requirements),
      referralBonus,
      isHot ? 1 : 0,
      JSON.stringify(matchingKeywords)
    )

    const job = jobQueries.findById.get(id) as Job
    res.status(201).json(formatJob(job))
  } catch (error) {
    console.error('Create job error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Update job (admin only)
router.put('/:id', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const job = jobQueries.findById.get(req.params.id) as Job | undefined
    if (!job) {
      return res.status(404).json({ message: 'Offre non trouvée' })
    }

    const {
      title = job.title,
      department = job.department,
      location = job.location,
      type = job.type,
      description = job.description,
      requirements,
      referralBonus = job.referral_bonus,
      isHot,
      matchingKeywords,
    } = req.body

    jobQueries.update.run(
      title,
      department,
      location,
      type,
      description,
      requirements ? JSON.stringify(requirements) : job.requirements,
      referralBonus,
      isHot !== undefined ? (isHot ? 1 : 0) : job.is_hot,
      matchingKeywords ? JSON.stringify(matchingKeywords) : job.matching_keywords,
      req.params.id
    )

    const updatedJob = jobQueries.findById.get(req.params.id) as Job
    res.json(formatJob(updatedJob))
  } catch (error) {
    console.error('Update job error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Deactivate job (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const job = jobQueries.findById.get(req.params.id)
    if (!job) {
      return res.status(404).json({ message: 'Offre non trouvée' })
    }

    jobQueries.deactivate.run(req.params.id)
    res.json({ message: 'Offre désactivée' })
  } catch (error) {
    console.error('Delete job error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
