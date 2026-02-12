import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { userQueries } from '../db/database.js'

const JWT_SECRET = process.env.JWT_SECRET || 'cooptation-secret-key-change-in-production'

export interface AuthRequest extends Request {
  user?: {
    id: string
    email: string
    role: string
  }
}

export function generateToken(user: { id: string; email: string; role: string }): string {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export function verifyToken(token: string): { id: string; email: string; role: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string }
  } catch {
    return null
  }
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token manquant' })
  }

  const token = authHeader.split(' ')[1]
  const decoded = verifyToken(token)

  if (!decoded) {
    return res.status(401).json({ message: 'Token invalide' })
  }

  // Verify user still exists
  const user = userQueries.findById.get(decoded.id) as { id: string; email: string; role: string } | undefined
  if (!user) {
    return res.status(401).json({ message: 'Utilisateur non trouvé' })
  }

  req.user = decoded
  next()
}

export function adminMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Accès refusé' })
  }
  next()
}
