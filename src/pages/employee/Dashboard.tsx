import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  Users,
  Gift,
  ArrowRight,
  Sparkles,
  Flame,
  Clock,
} from 'lucide-react'
import { Card, CardTitle, Button, Badge, PointsBadge, LevelBadge, Progress } from '../../components/ui'
import { useAuthStore } from '../../stores/authStore'

// Mock data for demo
const suggestedJobs = [
  {
    id: '1',
    title: 'Développeur Full Stack Senior',
    department: 'IT / Tech',
    location: 'Paris',
    referralBonus: 2000,
    matchScore: 95,
    isHot: true,
  },
  {
    id: '2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Lyon',
    referralBonus: 1500,
    matchScore: 82,
    isHot: false,
  },
  {
    id: '3',
    title: 'Data Engineer',
    department: 'Data',
    location: 'Paris',
    referralBonus: 1800,
    matchScore: 78,
    isHot: true,
  },
]

const recentReferrals = [
  {
    id: '1',
    candidateName: 'Jean Martin',
    jobTitle: 'Dev Frontend',
    status: 'interviewing',
    statusLabel: 'En entretien',
    updatedAt: '2 jours',
  },
  {
    id: '2',
    candidateName: 'Sophie Durand',
    jobTitle: 'UX Designer',
    status: 'contacted',
    statusLabel: 'Contactée',
    updatedAt: '5 jours',
  },
]

const statusColors: Record<string, string> = {
  pending: 'warning',
  contacted: 'info',
  interviewing: 'primary',
  offer: 'accent',
  hired: 'success',
  rejected: 'danger',
}

export default function Dashboard() {
  const { user } = useAuthStore()

  const stats = [
    { label: 'Cooptations', value: user?.referralCount || 0, icon: Users, color: 'primary' },
    { label: 'Embauches', value: user?.hiredCount || 0, icon: Sparkles, color: 'success' },
    { label: 'Points', value: user?.points || 0, icon: TrendingUp, color: 'accent' },
  ]

  // Calculate next level progress
  const currentLevelPoints = (user?.level || 1) * 500
  const nextLevelPoints = ((user?.level || 1) + 1) * 500
  const progressToNextLevel = ((user?.points || 0) - currentLevelPoints) / (nextLevelPoints - currentLevelPoints) * 100

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Bonjour, {user?.firstName} ! 👋
          </h1>
          <p className="text-slate-600 mt-1">
            Prêt à recruter les meilleurs talents ?
          </p>
        </div>
        <Link to="/refer">
          <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Coopter maintenant
          </Button>
        </Link>
      </div>

      {/* Stats + Level */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Stats cards */}
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-3xl font-display font-bold text-slate-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-500`} />
                </div>
              </div>
              {/* Decorative gradient */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-500`} />
            </Card>
          </motion.div>
        ))}

        {/* Level card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-gradient-to-br from-primary-500 to-energy-500 text-white border-0">
            <div className="flex items-center justify-between mb-3">
              <LevelBadge level={user?.level || 1} size="md" className="bg-white/20" />
              <PointsBadge points={user?.points || 0} size="sm" />
            </div>
            <p className="text-sm text-white/80 mb-2">Prochain niveau</p>
            <Progress
              value={progressToNextLevel}
              variant="accent"
              size="md"
              className="bg-white/20"
            />
            <p className="text-xs text-white/60 mt-2">
              {nextLevelPoints - (user?.points || 0)} points restants
            </p>
          </Card>
        </motion.div>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Suggested jobs */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Offres pour vous</CardTitle>
            <Link to="/jobs" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Voir toutes →
            </Link>
          </div>

          <div className="space-y-4">
            {suggestedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link to={`/refer/${job.id}`}>
                  <div className="p-4 rounded-xl border border-slate-200 hover:border-primary-300 hover:shadow-md transition-all group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-slate-900 truncate group-hover:text-primary-600 transition-colors">
                            {job.title}
                          </h3>
                          {job.isHot && (
                            <Badge variant="danger" size="sm">
                              <Flame className="w-3 h-3 mr-1" />
                              Hot
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 mt-1">
                          {job.department} · {job.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-success-600 font-semibold">
                          <Gift className="w-4 h-4" />
                          {job.referralBonus}€
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <div
                            className="h-1.5 w-12 bg-slate-200 rounded-full overflow-hidden"
                          >
                            <div
                              className="h-full bg-primary-500 rounded-full"
                              style={{ width: `${job.matchScore}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">{job.matchScore}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Recent referrals */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Mes cooptations récentes</CardTitle>
            <Link to="/my-referrals" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Voir toutes →
            </Link>
          </div>

          {recentReferrals.length > 0 ? (
            <div className="space-y-4">
              {recentReferrals.map((referral, index) => (
                <motion.div
                  key={referral.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-50"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold text-sm">
                    {referral.candidateName.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {referral.candidateName}
                    </p>
                    <p className="text-sm text-slate-500 truncate">{referral.jobTitle}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={statusColors[referral.status] as 'primary' | 'success' | 'warning' | 'danger' | 'info'} size="sm">
                      {referral.statusLabel}
                    </Badge>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {referral.updatedAt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                <Users className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">Aucune cooptation pour le moment</p>
              <p className="text-sm text-slate-500 mt-1">
                Commencez par recommander un talent !
              </p>
              <Link to="/refer">
                <Button variant="primary" size="sm" className="mt-4">
                  Faire ma première cooptation
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
