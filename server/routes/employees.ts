import { Router } from 'express'
import { userQueries, generateId, pointsQueries } from '../db/database.js'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

// Complete onboarding
router.post('/:id/onboarding', authMiddleware, (req: AuthRequest, res) => {
  try {
    const { expertiseAreas = [] } = req.body

    // Verify user is updating their own profile
    if (req.user!.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès refusé' })
    }

    // Update user
    userQueries.updateOnboarding.run(JSON.stringify(expertiseAreas), req.params.id)

    // Record points event
    const eventId = generateId()
    pointsQueries.addEvent.run(eventId, req.params.id, 'onboarding_completed', 50, null)

    // Get updated user
    const user = userQueries.findById.get(req.params.id) as Record<string, unknown>

    res.json({
      onboardingCompleted: true,
      expertiseAreas,
      points: user.points,
    })
  } catch (error) {
    console.error('Complete onboarding error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get leaderboard
router.get('/leaderboard', authMiddleware, (req, res) => {
  try {
    const leaderboard = userQueries.getLeaderboard.all() as Array<{
      id: string
      first_name: string
      last_name: string
      department: string
      points: number
      level: number
      referral_count: number
      hired_count: number
      avatar: string | null
    }>

    res.json(
      leaderboard.map((user, index) => ({
        rank: index + 1,
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        department: user.department,
        points: user.points,
        level: user.level,
        referralCount: user.referral_count,
        hiredCount: user.hired_count,
        avatar: user.avatar,
      }))
    )
  } catch (error) {
    console.error('Get leaderboard error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// Get user points history
router.get('/:id/points', authMiddleware, (req: AuthRequest, res) => {
  try {
    // Only allow users to see their own points or admin
    if (req.user!.id !== req.params.id && req.user!.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' })
    }

    const events = pointsQueries.getByUser.all(req.params.id) as Array<{
      id: string
      user_id: string
      action: string
      points: number
      referral_id: string | null
      created_at: string
    }>

    res.json(
      events.map((event) => ({
        id: event.id,
        action: event.action,
        points: event.points,
        referralId: event.referral_id,
        createdAt: event.created_at,
      }))
    )
  } catch (error) {
    console.error('Get points history error:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
