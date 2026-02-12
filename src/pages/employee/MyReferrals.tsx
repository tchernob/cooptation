import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Users,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  Phone,
  Mail,
  Briefcase,
  ChevronRight,
} from 'lucide-react'
import { Card, CardTitle, Button, Badge } from '../../components/ui'

// Mock referrals data
const referrals = [
  {
    id: '1',
    candidateName: 'Jean Martin',
    candidateEmail: 'jean.martin@email.com',
    candidatePhone: '06 12 34 56 78',
    jobId: '1',
    jobTitle: 'Développeur Full Stack Senior',
    department: 'IT / Tech',
    recommendation: 'Ancien collègue chez TechCorp, excellent développeur avec 5 ans d\'expérience React.',
    relationship: 'colleague',
    confidenceLevel: 5,
    status: 'interviewing',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
    timeline: [
      { status: 'pending', label: 'Cooptation envoyée', date: '10 jan.', completed: true },
      { status: 'contacted', label: 'Candidat contacté', date: '12 jan.', completed: true },
      { status: 'interviewing', label: 'En entretien', date: '15 jan.', completed: true, current: true },
      { status: 'offer', label: 'Offre', date: null, completed: false },
      { status: 'hired', label: 'Embauché', date: null, completed: false },
    ],
  },
  {
    id: '2',
    candidateName: 'Sophie Durand',
    candidateEmail: 'sophie.durand@email.com',
    candidatePhone: '06 98 76 54 32',
    jobId: '2',
    jobTitle: 'Product Designer',
    department: 'Design',
    recommendation: 'Amie de promo, très créative et rigoureuse.',
    relationship: 'school',
    confidenceLevel: 4,
    status: 'contacted',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-12',
    timeline: [
      { status: 'pending', label: 'Cooptation envoyée', date: '8 jan.', completed: true },
      { status: 'contacted', label: 'Candidat contacté', date: '12 jan.', completed: true, current: true },
      { status: 'interviewing', label: 'En entretien', date: null, completed: false },
      { status: 'offer', label: 'Offre', date: null, completed: false },
      { status: 'hired', label: 'Embauché', date: null, completed: false },
    ],
  },
  {
    id: '3',
    candidateName: 'Pierre Lefebvre',
    candidateEmail: 'pierre.l@email.com',
    jobId: '3',
    jobTitle: 'Data Engineer',
    department: 'Data',
    recommendation: 'Expert Python rencontré lors d\'une conférence.',
    relationship: 'other',
    confidenceLevel: 3,
    status: 'rejected',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-10',
    timeline: [
      { status: 'pending', label: 'Cooptation envoyée', date: '1 jan.', completed: true },
      { status: 'contacted', label: 'Candidat contacté', date: '3 jan.', completed: true },
      { status: 'rejected', label: 'Non retenu', date: '10 jan.', completed: true, current: true, isNegative: true },
    ],
  },
]

const statusConfig: Record<string, { label: string; variant: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'accent'; icon: typeof Clock }> = {
  pending: { label: 'En attente', variant: 'warning', icon: Clock },
  contacted: { label: 'Contacté', variant: 'info', icon: MessageSquare },
  interviewing: { label: 'En entretien', variant: 'primary', icon: Users },
  offer: { label: 'Offre', variant: 'accent', icon: Briefcase },
  hired: { label: 'Embauché', variant: 'success', icon: CheckCircle },
  rejected: { label: 'Non retenu', variant: 'danger', icon: XCircle },
}

const relationshipLabels: Record<string, string> = {
  colleague: 'Ancien collègue',
  friend: 'Ami(e)',
  school: 'Camarade de promo',
  family: 'Famille',
  other: 'Autre',
}

export default function MyReferrals() {
  const activeReferrals = referrals.filter((r) => !['hired', 'rejected'].includes(r.status))
  const completedReferrals = referrals.filter((r) => ['hired', 'rejected'].includes(r.status))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Mes cooptations
          </h1>
          <p className="text-slate-600 mt-1">
            Suivez l'avancement de vos recommandations
          </p>
        </div>
        <Link to="/refer">
          <Button>
            Nouvelle cooptation
          </Button>
        </Link>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: referrals.length, color: 'slate' },
          { label: 'En cours', value: activeReferrals.length, color: 'primary' },
          { label: 'Embauchés', value: referrals.filter((r) => r.status === 'hired').length, color: 'success' },
          { label: 'Non retenus', value: referrals.filter((r) => r.status === 'rejected').length, color: 'slate' },
        ].map((stat) => (
          <Card key={stat.label} padding="sm" className="text-center">
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Active referrals */}
      {activeReferrals.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">En cours</h2>
          <div className="space-y-4">
            {activeReferrals.map((referral, index) => {
              const statusInfo = statusConfig[referral.status]
              return (
                <motion.div
                  key={referral.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card padding="none">
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                        {/* Candidate info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold">
                              {referral.candidateName.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                              <h3 className="font-semibold text-slate-900">{referral.candidateName}</h3>
                              <p className="text-sm text-slate-500">{referral.jobTitle}</p>
                            </div>
                            <Badge variant={statusInfo.variant} className="ml-auto lg:hidden">
                              {statusInfo.label}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                            <span className="flex items-center gap-1">
                              <Mail className="w-4 h-4" />
                              {referral.candidateEmail}
                            </span>
                            {referral.candidatePhone && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-4 h-4" />
                                {referral.candidatePhone}
                              </span>
                            )}
                          </div>

                          <div className="bg-slate-50 rounded-lg p-3 mb-4">
                            <p className="text-sm text-slate-600">
                              <span className="font-medium text-slate-700">Votre recommandation :</span>{' '}
                              {referral.recommendation}
                            </p>
                            <p className="text-xs text-slate-400 mt-2">
                              {relationshipLabels[referral.relationship]} · Confiance : {'⭐'.repeat(referral.confidenceLevel)}
                            </p>
                          </div>
                        </div>

                        {/* Timeline */}
                        <div className="lg:w-72">
                          <Badge variant={statusInfo.variant} className="hidden lg:inline-flex mb-4">
                            <statusInfo.icon className="w-3 h-3 mr-1" />
                            {statusInfo.label}
                          </Badge>

                          <div className="relative pl-6">
                            {referral.timeline.map((step, i) => (
                              <div key={step.status} className="relative pb-4 last:pb-0">
                                {/* Connector line */}
                                {i < referral.timeline.length - 1 && (
                                  <div
                                    className={`absolute left-0 top-3 w-0.5 h-full -ml-3 ${
                                      step.completed ? 'bg-primary-500' : 'bg-slate-200'
                                    }`}
                                  />
                                )}
                                {/* Dot */}
                                <div
                                  className={`absolute left-0 w-2.5 h-2.5 rounded-full -ml-[13px] top-1.5 ${
                                    step.current
                                      ? 'bg-primary-500 ring-4 ring-primary-100'
                                      : step.completed
                                      ? step.isNegative ? 'bg-red-500' : 'bg-primary-500'
                                      : 'bg-slate-300'
                                  }`}
                                />
                                {/* Content */}
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`text-sm ${
                                      step.current ? 'font-medium text-primary-600' : 'text-slate-600'
                                    }`}
                                  >
                                    {step.label}
                                  </span>
                                  {step.date && (
                                    <span className="text-xs text-slate-400">{step.date}</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Completed referrals */}
      {completedReferrals.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Terminées</h2>
          <div className="space-y-3">
            {completedReferrals.map((referral) => {
              const statusInfo = statusConfig[referral.status]
              return (
                <Card key={referral.id} padding="sm" className="opacity-75 hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
                      {referral.candidateName.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate">{referral.candidateName}</p>
                      <p className="text-sm text-slate-500 truncate">{referral.jobTitle}</p>
                    </div>
                    <Badge variant={statusInfo.variant} size="sm">
                      {statusInfo.label}
                    </Badge>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Empty state */}
      {referrals.length === 0 && (
        <Card className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
            <Users className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-600 font-medium">Aucune cooptation pour le moment</p>
          <p className="text-sm text-slate-500 mt-1">
            Recommandez vos premiers talents !
          </p>
          <Link to="/refer">
            <Button className="mt-4">
              Faire ma première cooptation
            </Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
