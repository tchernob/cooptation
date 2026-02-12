import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Mail,
  Calendar,
  ArrowRight,
  Star,
  TrendingUp,
  AlertCircle,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock data
const stats = {
  toProcess: 12,
  contacted: 8,
  interviewing: 5,
  offers: 3,
  thisWeek: {
    new: 6,
    processed: 4,
  }
}

const urgentCandidates = [
  {
    id: '1',
    name: 'Jean Martin',
    job: 'Développeur Full Stack Senior',
    referrer: 'Marie Dupont',
    daysWaiting: 5,
    confidenceLevel: 5,
  },
  {
    id: '2',
    name: 'Sophie Durand',
    job: 'Product Designer',
    referrer: 'Pierre Lefebvre',
    daysWaiting: 3,
    confidenceLevel: 4,
  },
]

const todayInterviews = [
  {
    id: '1',
    name: 'Lucas Bernard',
    job: 'Data Engineer',
    time: '10:00',
    type: 'Technique',
  },
  {
    id: '2',
    name: 'Emma Petit',
    job: 'Commercial B2B',
    time: '14:30',
    type: 'Final',
  },
]

const recentActivity = [
  { id: '1', type: 'new', message: 'Nouvelle cooptation : Jean Martin pour Dev Full Stack', time: '2h', referrer: 'Marie D.' },
  { id: '2', type: 'interview', message: 'Entretien planifié avec Sophie Durand', time: '4h', referrer: 'Pierre L.' },
  { id: '3', type: 'offer', message: 'Offre envoyée à Emma Petit', time: '1j', referrer: 'Thomas R.' },
  { id: '4', type: 'hired', message: 'Antoine Moreau a accepté l\'offre !', time: '2j', referrer: 'Julie M.' },
]

export default function RecruiterDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Bonjour ! Voici votre journée
        </h1>
        <p className="text-slate-600 mt-1">
          {stats.toProcess} candidats en attente de traitement
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'À traiter', value: stats.toProcess, icon: Clock, color: 'amber', urgent: true },
          { label: 'Contactés', value: stats.contacted, icon: Mail, color: 'blue' },
          { label: 'En entretien', value: stats.interviewing, icon: Users, color: 'purple' },
          { label: 'Offres en cours', value: stats.offers, icon: CheckCircle, color: 'green' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`relative ${stat.urgent ? 'ring-2 ring-amber-200' : ''}`}>
              {stat.urgent && (
                <div className="absolute -top-2 -right-2">
                  <span className="flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-amber-500 items-center justify-center">
                      <AlertCircle className="w-3 h-3 text-white" />
                    </span>
                  </span>
                </div>
              )}
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Urgent candidates */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <CardTitle>Candidats prioritaires</CardTitle>
            <Link to="/recruiter/candidates">
              <Button variant="ghost" size="sm">
                Voir tous <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {urgentCandidates.map((candidate, index) => (
              <motion.div
                key={candidate.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-amber-50 border border-amber-200 rounded-xl"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{candidate.name}</h3>
                    <div className="flex items-center">
                      {Array.from({ length: candidate.confidenceLevel }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600">{candidate.job}</p>
                  <p className="text-xs text-slate-400">Coopté par {candidate.referrer}</p>
                </div>

                <div className="text-right">
                  <Badge variant="warning" size="sm">
                    <Clock className="w-3 h-3 mr-1" />
                    {candidate.daysWaiting}j d'attente
                  </Badge>
                </div>

                <Link to={`/recruiter/candidates/${candidate.id}`}>
                  <Button size="sm">Traiter</Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Today's interviews */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <CardTitle>Entretiens du jour</CardTitle>
            <Badge variant="primary" size="sm">{todayInterviews.length}</Badge>
          </div>

          <div className="space-y-3">
            {todayInterviews.map((interview, index) => (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-slate-50 rounded-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-blue-600">{interview.time}</span>
                  <Badge variant="info" size="sm">{interview.type}</Badge>
                </div>
                <p className="font-medium text-slate-900">{interview.name}</p>
                <p className="text-sm text-slate-500">{interview.job}</p>
              </motion.div>
            ))}

            {todayInterviews.length === 0 && (
              <div className="text-center py-8 text-slate-400">
                <Calendar className="w-8 h-8 mx-auto mb-2" />
                <p>Aucun entretien prévu</p>
              </div>
            )}
          </div>

          <Link to="/recruiter/agenda" className="block mt-4">
            <Button variant="outline" className="w-full">
              <Calendar className="w-4 h-4 mr-2" />
              Voir l'agenda
            </Button>
          </Link>
        </Card>
      </div>

      {/* Activity feed */}
      <Card>
        <CardTitle className="mb-4">Activité récente</CardTitle>

        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'hired' ? 'bg-green-500' :
                activity.type === 'new' ? 'bg-blue-500' :
                activity.type === 'offer' ? 'bg-purple-500' :
                'bg-amber-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm text-slate-700">{activity.message}</p>
                <p className="text-xs text-slate-400">{activity.referrer} · {activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Weekly stats */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-green-500" />
          <CardTitle>Cette semaine</CardTitle>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <p className="text-3xl font-bold text-blue-600">{stats.thisWeek.new}</p>
            <p className="text-sm text-slate-600">Nouvelles cooptations</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-xl">
            <p className="text-3xl font-bold text-green-600">{stats.thisWeek.processed}</p>
            <p className="text-sm text-slate-600">Candidats traités</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
