// User / Employee types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  department: string
  jobTitle: string
  location: string
  avatar?: string
  onboardingCompleted: boolean
  expertiseAreas: string[]
  points: number
  level: number
  badges: Badge[]
  referralCount: number
  hiredCount: number
  createdAt: string
}

// Job types
export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: 'CDI' | 'CDD' | 'Stage' | 'Alternance'
  description: string
  requirements: string[]
  referralBonus: number
  postedAt: string
  closesAt: string
  isHot: boolean
  matchingKeywords: string[]
  matchScore?: number
}

// Referral types
export type ReferralStatus =
  | 'pending'
  | 'contacted'
  | 'interviewing'
  | 'offer'
  | 'hired'
  | 'rejected'

export type Relationship =
  | 'colleague'
  | 'friend'
  | 'school'
  | 'family'
  | 'other'

export interface Referral {
  id: string
  jobId: string
  job?: Job
  referrerId: string
  candidateEmail: string
  candidateName: string
  candidatePhone?: string
  candidateLinkedIn?: string
  recommendation: string
  relationship: Relationship
  confidenceLevel: 1 | 2 | 3 | 4 | 5
  status: ReferralStatus
  createdAt: string
  updatedAt: string
}

// Gamification types
export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt?: string
}

export interface PointsEvent {
  id: string
  userId: string
  action: string
  points: number
  createdAt: string
}

// Stats types
export interface UserStats {
  totalReferrals: number
  hiredReferrals: number
  pendingReferrals: number
  totalPoints: number
  rank: number
  level: number
}

export interface AdminStats {
  totalReferrals: number
  totalHired: number
  conversionRate: number
  activeEmployees: number
  totalBonusesPaid: number
  referralsThisMonth: number
}

// Onboarding types
export interface OnboardingData {
  step: number
  expertiseAreas: string[]
  hasReferralInMind: boolean
}
