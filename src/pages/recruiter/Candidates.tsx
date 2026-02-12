import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Filter,
  Users,
  Star,
  Mail,
  Phone,
  Calendar,
  ChevronDown,
  ChevronRight,
  UserCheck,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  MoreVertical,
} from 'lucide-react'
import { Card, Button, Badge, Input } from '../../components/ui'

// Mock candidates data
const mockCandidates = [
  {
    id: '1',
    candidateName: 'Jean Martin',
    candidateEmail: 'jean.martin@email.com',
    candidatePhone: '06 12 34 56 78',
    jobTitle: 'Développeur Full Stack Senior',
    jobId: 'job-1',
    department: 'IT / Tech',
    referrerName: 'Marie Dupont',
    referrerDepartment: 'IT / Tech',
    recommendation: 'Ancien collègue chez TechCorp, excellent développeur avec 5 ans d\'expérience React. Très autonome et bon esprit d\'équipe.',
    confidenceLevel: 5,
    relationship: 'Ancien collègue',
    status: 'interviewing',
    appliedAt: '2024-01-15',
    updatedAt: '2024-01-20',
    hasCV: true,
    linkedIn: 'linkedin.com/in/jeanmartin',
  },
  {
    id: '2',
    candidateName: 'Sophie Durand',
    candidateEmail: 'sophie.durand@email.com',
    candidatePhone: '06 98 76 54 32',
    jobTitle: 'Product Designer',
    jobId: 'job-2',
    department: 'Design',
    referrerName: 'Pierre Lefebvre',
    referrerDepartment: 'Design',
    recommendation: 'Amie de promo, très créative et rigoureuse. A travaillé sur des projets SaaS B2B.',
    confidenceLevel: 4,
    relationship: 'Camarade de promo',
    status: 'contacted',
    appliedAt: '2024-01-18',
    updatedAt: '2024-01-19',
    hasCV: true,
    linkedIn: 'linkedin.com/in/sophiedurand',
  },
  {
    id: '3',
    candidateName: 'Lucas Bernard',
    candidateEmail: 'lucas.b@email.com',
    jobTitle: 'Data Engineer',
    jobId: 'job-3',
    department: 'Data',
    referrerName: 'Marie Dupont',
    referrerDepartment: 'IT / Tech',
    recommendation: 'Expert Python rencontré lors d\'une conférence. Très compétent sur Spark et l\'écosystème data.',
    confidenceLevel: 3,
    relationship: 'Contact professionnel',
    status: 'pending',
    appliedAt: '2024-01-20',
    updatedAt: '2024-01-20',
    hasCV: false,
  },
  {
    id: '4',
    candidateName: 'Emma Petit',
    candidateEmail: 'emma.petit@email.com',
    candidatePhone: '06 55 44 33 22',
    jobTitle: 'Commercial B2B',
    jobId: 'job-5',
    department: 'Commercial',
    referrerName: 'Thomas Roux',
    referrerDepartment: 'Commercial',
    recommendation: 'Ancienne collègue, excellente commerciale avec un track record impressionnant.',
    confidenceLevel: 5,
    relationship: 'Ancien collègue',
    status: 'offer',
    appliedAt: '2024-01-10',
    updatedAt: '2024-01-22',
    hasCV: true,
  },
]

const statusConfig: Record<string, { label: string; variant: 'warning' | 'info' | 'primary' | 'accent' | 'success' | 'danger'; icon: typeof Clock }> = {
  pending: { label: 'En attente', variant: 'warning', icon: Clock },
  contacted: { label: 'Contacté', variant: 'info', icon: Mail },
  interviewing: { label: 'En entretien', variant: 'primary', icon: Users },
  offer: { label: 'Offre', variant: 'accent', icon: CheckCircle },
  hired: { label: 'Embauché', variant: 'success', icon: UserCheck },
  rejected: { label: 'Non retenu', variant: 'danger', icon: XCircle },
}

const statuses = ['Tous', 'pending', 'contacted', 'interviewing', 'offer', 'hired', 'rejected']

export default function RecruiterCandidates() {
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('Tous')
  const [expandedCandidate, setExpandedCandidate] = useState<string | null>(null)

  const filteredCandidates = mockCandidates.filter((candidate) => {
    const matchesSearch =
      candidate.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      candidate.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
      candidate.referrerName.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = selectedStatus === 'Tous' || candidate.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (candidateId: string, newStatus: string) => {
    // In real app, this would call API
    console.log(`Changing status of ${candidateId} to ${newStatus}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Candidats cooptés
          </h1>
          <p className="text-slate-600 mt-1">
            {filteredCandidates.length} candidat{filteredCandidates.length > 1 ? 's' : ''} à traiter
          </p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = mockCandidates.filter((c) => c.status === status).length
          return (
            <button
              key={status}
              onClick={() => setSelectedStatus(selectedStatus === status ? 'Tous' : status)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selectedStatus === status
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <config.icon className={`w-5 h-5 mb-2 text-${config.variant}-500`} />
              <p className="text-2xl font-bold text-slate-900">{count}</p>
              <p className="text-xs text-slate-500">{config.label}</p>
            </button>
          )
        })}
      </div>

      {/* Search and filters */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Rechercher un candidat, poste, cooptant..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-5 h-5" />}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedStatus === status
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status === 'Tous' ? 'Tous' : statusConfig[status]?.label || status}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Candidates list */}
      <div className="space-y-4">
        {filteredCandidates.map((candidate, index) => {
          const statusInfo = statusConfig[candidate.status]
          const isExpanded = expandedCandidate === candidate.id

          return (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card padding="none" className="overflow-hidden">
                {/* Main row */}
                <div
                  className="p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedCandidate(isExpanded ? null : candidate.id)}
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {candidate.candidateName.split(' ').map((n) => n[0]).join('')}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900">{candidate.candidateName}</h3>
                        <Badge variant="primary" size="sm">Cooptation</Badge>
                        {candidate.confidenceLevel >= 4 && (
                          <div className="flex items-center text-amber-500">
                            <Star className="w-4 h-4 fill-current" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-slate-500">{candidate.jobTitle}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        Coopté par {candidate.referrerName} · {candidate.relationship}
                      </p>
                    </div>

                    {/* Status */}
                    <Badge variant={statusInfo.variant} size="md">
                      <statusInfo.icon className="w-3 h-3 mr-1" />
                      {statusInfo.label}
                    </Badge>

                    {/* Expand indicator */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </motion.div>
                  </div>
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 border-t border-slate-100">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
                          {/* Contact info */}
                          <div>
                            <h4 className="font-medium text-slate-900 mb-3">Contact</h4>
                            <div className="space-y-2 text-sm">
                              <a
                                href={`mailto:${candidate.candidateEmail}`}
                                className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                              >
                                <Mail className="w-4 h-4" />
                                {candidate.candidateEmail}
                              </a>
                              {candidate.candidatePhone && (
                                <a
                                  href={`tel:${candidate.candidatePhone}`}
                                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                                >
                                  <Phone className="w-4 h-4" />
                                  {candidate.candidatePhone}
                                </a>
                              )}
                              {candidate.linkedIn && (
                                <a
                                  href={`https://${candidate.linkedIn}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                                >
                                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                  </svg>
                                  LinkedIn
                                </a>
                              )}
                            </div>
                          </div>

                          {/* Recommendation */}
                          <div>
                            <h4 className="font-medium text-slate-900 mb-3">Recommandation</h4>
                            <div className="bg-slate-50 rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="w-4 h-4 text-slate-400" />
                                <span className="text-sm font-medium text-slate-700">
                                  {candidate.referrerName}
                                </span>
                                <div className="flex items-center">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3 h-3 ${
                                        i < candidate.confidenceLevel
                                          ? 'text-amber-400 fill-current'
                                          : 'text-slate-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-slate-600">{candidate.recommendation}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div>
                            <h4 className="font-medium text-slate-900 mb-3">Actions</h4>
                            <div className="space-y-2">
                              <select
                                value={candidate.status}
                                onChange={(e) => handleStatusChange(candidate.id, e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              >
                                {Object.entries(statusConfig).map(([status, config]) => (
                                  <option key={status} value={status}>
                                    {config.label}
                                  </option>
                                ))}
                              </select>

                              <div className="flex gap-2">
                                <Button size="sm" variant="secondary" className="flex-1">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  Planifier
                                </Button>
                                <Button size="sm" className="flex-1">
                                  <Mail className="w-4 h-4 mr-1" />
                                  Contacter
                                </Button>
                              </div>

                              {candidate.hasCV && (
                                <Button size="sm" variant="outline" className="w-full">
                                  Voir le CV
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {filteredCandidates.length === 0 && (
        <Card className="text-center py-12">
          <Users className="w-12 h-12 mx-auto text-slate-300 mb-4" />
          <p className="text-slate-600">Aucun candidat trouvé</p>
        </Card>
      )}
    </div>
  )
}
