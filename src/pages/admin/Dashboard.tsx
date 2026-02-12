import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  TrendingUp,
  TrendingDown,
  Gift,
  Target,
  Award,
  Briefcase,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Filter,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock stats data
const stats = {
  totalReferrals: 147,
  referralsChange: 12,
  totalHired: 23,
  hiredChange: 3,
  conversionRate: 15.6,
  conversionChange: 2.1,
  activeEmployees: 89,
  employeesChange: 7,
  totalBonusesPaid: 34500,
  bonusesChange: 4500,
  avgTimeToHire: 28,
  timeChange: -3,
}

const funnel = [
  { stage: 'Cooptations', count: 147, color: 'primary' },
  { stage: 'Contactés', count: 98, color: 'info' },
  { stage: 'Entretiens', count: 52, color: 'warning' },
  { stage: 'Offres', count: 31, color: 'accent' },
  { stage: 'Embauchés', count: 23, color: 'success' },
]

const topReferrers = [
  { id: '1', name: 'Marie Dupont', department: 'IT / Tech', referrals: 12, hired: 4, points: 2850 },
  { id: '2', name: 'Thomas Roux', department: 'Commercial', referrals: 9, hired: 3, points: 2100 },
  { id: '3', name: 'Julie Martin', department: 'Design', referrals: 8, hired: 2, points: 1600 },
  { id: '4', name: 'Pierre Bernard', department: 'Data', referrals: 7, hired: 2, points: 1450 },
  { id: '5', name: 'Sophie Petit', department: 'Marketing', referrals: 6, hired: 1, points: 950 },
]

const topJobs = [
  { id: '1', title: 'Développeur Full Stack', department: 'IT / Tech', referrals: 24, hired: 5 },
  { id: '2', title: 'Product Designer', department: 'Design', referrals: 18, hired: 3 },
  { id: '3', title: 'Commercial B2B', department: 'Commercial', referrals: 15, hired: 4 },
  { id: '4', title: 'Data Engineer', department: 'Data', referrals: 12, hired: 2 },
]

const recentActivity = [
  { id: '1', type: 'hired', message: 'Jean Martin embauché comme Dev Full Stack', time: '2h', referrer: 'Marie D.' },
  { id: '2', type: 'referral', message: 'Nouvelle cooptation pour Product Designer', time: '4h', referrer: 'Julie M.' },
  { id: '3', type: 'interview', message: 'Sophie Durand passe en entretien', time: '6h', referrer: 'Pierre B.' },
  { id: '4', type: 'referral', message: 'Nouvelle cooptation pour Data Engineer', time: '1j', referrer: 'Marie D.' },
]

export default function AdminDashboard() {
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Dashboard Cooptation
          </h1>
          <p className="text-slate-600 mt-1">
            Vue d'ensemble du programme de cooptation
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 rounded-lg p-1">
            {(['week', 'month', 'quarter', 'year'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  period === p
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p === 'week' && 'Semaine'}
                {p === 'month' && 'Mois'}
                {p === 'quarter' && 'Trimestre'}
                {p === 'year' && 'Année'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Cooptations', value: stats.totalReferrals, change: stats.referralsChange, icon: Users, color: 'primary', suffix: '' },
          { label: 'Embauchés', value: stats.totalHired, change: stats.hiredChange, icon: Award, color: 'success', suffix: '' },
          { label: 'Taux conversion', value: stats.conversionRate, change: stats.conversionChange, icon: Target, color: 'accent', suffix: '%' },
          { label: 'Cooptants actifs', value: stats.activeEmployees, change: stats.employeesChange, icon: TrendingUp, color: 'info', suffix: '' },
          { label: 'Primes versées', value: stats.totalBonusesPaid, change: stats.bonusesChange, icon: Gift, color: 'energy', suffix: '€', format: true },
          { label: 'Délai embauche', value: stats.avgTimeToHire, change: stats.timeChange, icon: Calendar, color: 'slate', suffix: 'j', invertChange: true },
        ].map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{kpi.label}</p>
                  <p className="text-2xl font-display font-bold text-slate-900 mt-1">
                    {kpi.format ? `${(kpi.value / 1000).toFixed(1)}k` : kpi.value}{kpi.suffix}
                  </p>
                </div>
                <div className={`p-2 rounded-lg bg-${kpi.color}-100`}>
                  <kpi.icon className={`w-5 h-5 text-${kpi.color}-500`} />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {(kpi.invertChange ? kpi.change < 0 : kpi.change > 0) ? (
                  <>
                    <ArrowUpRight className="w-4 h-4 text-success-500" />
                    <span className="text-sm text-success-600 font-medium">
                      +{Math.abs(kpi.change)}{kpi.suffix === '%' ? ' pts' : kpi.suffix}
                    </span>
                  </>
                ) : (
                  <>
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-red-600 font-medium">
                      {kpi.change}{kpi.suffix === '%' ? ' pts' : kpi.suffix}
                    </span>
                  </>
                )}
                <span className="text-xs text-slate-400">vs mois dernier</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Funnel + Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel */}
        <Card>
          <CardTitle className="mb-6">Funnel de conversion</CardTitle>
          <div className="space-y-4">
            {funnel.map((stage, index) => {
              const percentage = (stage.count / funnel[0].count) * 100
              const conversionFromPrev = index > 0
                ? ((stage.count / funnel[index - 1].count) * 100).toFixed(0)
                : null

              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700">{stage.stage}</span>
                      {conversionFromPrev && (
                        <Badge variant="default" size="sm">
                          {conversionFromPrev}%
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm font-bold text-slate-900">{stage.count}</span>
                  </div>
                  <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className={`h-full bg-${stage.color}-500 rounded-lg flex items-center justify-end pr-3`}
                    >
                      {percentage > 20 && (
                        <span className="text-xs font-bold text-white">
                          {percentage.toFixed(0)}%
                        </span>
                      )}
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Taux de conversion global</span>
              <span className="font-bold text-success-600">
                {((funnel[funnel.length - 1].count / funnel[0].count) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </Card>

        {/* Top Jobs */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Offres les plus cooptées</CardTitle>
            <Button variant="ghost" size="sm">Voir toutes</Button>
          </div>

          <div className="space-y-4">
            {topJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 truncate">{job.title}</p>
                  <p className="text-sm text-slate-500">{job.department}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{job.referrals}</p>
                  <p className="text-xs text-slate-500">{job.hired} embauchés</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Top cooptants</CardTitle>
            <Button variant="ghost" size="sm">Voir le classement</Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Rang</th>
                  <th className="pb-3 pr-4">Collaborateur</th>
                  <th className="pb-3 pr-4 text-center">Cooptations</th>
                  <th className="pb-3 pr-4 text-center">Embauchés</th>
                  <th className="pb-3 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topReferrers.map((referrer, index) => (
                  <motion.tr
                    key={referrer.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="py-3 pr-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-amber-100 text-amber-700' :
                        index === 1 ? 'bg-slate-200 text-slate-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold text-xs">
                          {referrer.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{referrer.name}</p>
                          <p className="text-xs text-slate-500">{referrer.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-center font-medium text-slate-900">
                      {referrer.referrals}
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <Badge variant="success" size="sm">{referrer.hired}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <span className="font-bold text-accent-600">{referrer.points.toLocaleString()}</span>
                      <span className="text-xs text-slate-400 ml-1">pts</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardTitle className="mb-6">Activité récente</CardTitle>

          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'hired' ? 'bg-success-500' :
                  activity.type === 'referral' ? 'bg-primary-500' :
                  'bg-amber-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">{activity.message}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {activity.referrer} · {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <Button variant="ghost" size="sm" className="w-full mt-4">
            Voir tout l'historique
          </Button>
        </Card>
      </div>
    </div>
  )
}
