import { Router } from 'express'
import { referralQueries, userQueries, pointsQueries, generateId } from '../db/database.js'
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

interface Referral {
  id: string
  job_id: string
  referrer_id: string
  candidate_name: string
  candidate_email: string
  candidate_phone: string | null
  candidate_linkedin: string | null
  recommendation: string
  relationship: string
  confidence_level: number
  status: string
  created_at: string
  updated_at: string
  job_title?: string
  job_department?: string
  referral_bonus?: number
  referrer_first_name?: string
  referrer_last_name?: string
}

function formatReferral(referral: Referral) {
  return {
    id: referral.id,
    jobId: referral.job_id,
    referrerId: referral.referrer_id,
    candidateName: referral.candidate_name,
    candidateEmail: referral.candidate_email,
    candidatePhone: referral.candidate_phone,
    candidateLinkedIn: referral.candidate_linkedin,
    recommendation: referral.recommendation,
    relationship: referral.relationship,
    confidenceLevel: referral.confidence_level,
    status: referral.status,
    createdAt: referral.created_at,
    updatedAt: referral.updated_at,
    jobTitle: referral.job_title,
    jobDepartment: referral.job_department,
    referralBonus: referral.referral_bonus,
    referrerName: referral.referrer_first_name
      ? `${referral.referrer_first_name} ${referral.referrer_last_name}`
      : undefined,
  }
}

// Points configuration
const POINTS = {
  referral_created: 50,
  candidate_contacted: 25,
  candidate_interviewing: 50,
  candidate_offer: 100,
  candidate_hired: 500,
}

// Get my referrals
router.get('/mine', authMiddleware, (req: AuthRequest, res) => {
  try {
    const referrals = referralQueries.findByReferrer.all(req.user!.id) as Referral[]
    res.json(referrals.map(formatReferral))
  } catch (error) {
    console.error('Get my referrals error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get my stats
router.get('/mine/stats', authMiddleware, (req: AuthRequest, res) => {
  try {
    const stats = referralQueries.getStatsByReferrer.get(req.user!.id) as {
      total: number
      hired: number
      pending: number
    }
    res.json(stats)
  } catch (error) {
    console.error('Get my stats error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Create referral
router.post('/', authMiddleware, (req: AuthRequest, res) => {
  try {
    const {
      jobId,
      candidateName,
      candidateEmail,
      candidatePhone,
      candidateLinkedIn,
      recommendation,
      relationship,
      confidenceLevel = 3,
    } = req.body

    // Validate required fields
    if (!jobId || !candidateName || !candidateEmail || !recommendation || !relationship) {
      return res.status(400).json({ message: 'Champs requis manquants' })
    }

    const id = generateId()
    referralQueries.create.run(
      id,
      jobId,
      req.user!.id,
      candidateName,
      candidateEmail,
      candidatePhone || null,
      candidateLinkedIn || null,
      recommendation,
      relationship,
      confidenceLevel
    )

    // Award points
    const pointsEventId = generateId()
    pointsQueries.addEvent.run(pointsEventId, req.user!.id, 'referral_created', POINTS.referral_created, id)
    userQueries.updatePoints.run(POINTS.referral_created, req.user!.id)
    userQueries.incrementReferralCount.run(req.user!.id)

    const referral = referralQueries.findById.get(id) as Referral
    res.status(201).json({
      referral: formatReferral(referral),
      pointsEarned: POINTS.referral_created,
    })
  } catch (error) {
    console.error('Create referral error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get all referrals (admin)
router.get('/', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const referrals = referralQueries.findAll.all() as Referral[]
    res.json(referrals.map(formatReferral))
  } catch (error) {
    console.error('Get all referrals error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get global stats (admin)
router.get('/stats', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const stats = referralQueries.getStats.get() as {
      total: number
      hired: number
      pending: number
    }
    res.json(stats)
  } catch (error) {
    console.error('Get stats error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Update referral status (admin)
router.patch('/:id/status', authMiddleware, adminMiddleware, (req: AuthRequest, res) => {
  try {
    const { status } = req.body
    const validStatuses = ['pending', 'contacted', 'interviewing', 'offer', 'hired', 'rejected']

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Statut invalide' })
    }

    const referral = referralQueries.findById.get(req.params.id) as Referral | undefined
    if (!referral) {
      return res.status(404).json({ message: 'Cooptation non trouvée' })
    }

    // Update status
    referralQueries.updateStatus.run(status, req.params.id)

    // Award points based on status change
    let pointsToAward = 0
    if (status === 'contacted' && referral.status === 'pending') {
      pointsToAward = POINTS.candidate_contacted
    } else if (status === 'interviewing' && referral.status === 'contacted') {
      pointsToAward = POINTS.candidate_interviewing
    } else if (status === 'offer' && referral.status === 'interviewing') {
      pointsToAward = POINTS.candidate_offer
    } else if (status === 'hired' && referral.status === 'offer') {
      pointsToAward = POINTS.candidate_hired
      userQueries.incrementHiredCount.run(referral.referrer_id)
    }

    if (pointsToAward > 0) {
      const pointsEventId = generateId()
      pointsQueries.addEvent.run(
        pointsEventId,
        referral.referrer_id,
        `candidate_${status}`,
        pointsToAward,
        req.params.id
      )
      userQueries.updatePoints.run(pointsToAward, referral.referrer_id)
    }

    const updatedReferral = referralQueries.findById.get(req.params.id) as Referral
    res.json({
      referral: formatReferral(updatedReferral),
      pointsAwarded: pointsToAward,
    })
  } catch (error) {
    console.error('Update referral status error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
