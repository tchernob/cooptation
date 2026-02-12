import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Target,
  BarChart3,
  PieChart,
  ArrowUpRight,
  Filter,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock analytics data
const monthlyData = [
  { month: 'Jan', referrals: 45, hired: 7, rate: 15.5 },
  { month: 'Fév', referrals: 52, hired: 8, rate: 15.4 },
  { month: 'Mar', referrals: 48, hired: 6, rate: 12.5 },
  { month: 'Avr', referrals: 61, hired: 10, rate: 16.4 },
  { month: 'Mai', referrals: 55, hired: 9, rate: 16.4 },
  { month: 'Juin', referrals: 67, hired: 11, rate: 16.4 },
  { month: 'Juil', referrals: 72, hired: 12, rate: 16.7 },
  { month: 'Août', referrals: 58, hired: 8, rate: 13.8 },
  { month: 'Sep', referrals: 78, hired: 13, rate: 16.7 },
  { month: 'Oct', referrals: 85, hired: 15, rate: 17.6 },
  { month: 'Nov', referrals: 92, hired: 16, rate: 17.4 },
  { month: 'Déc', referrals: 88, hired: 14, rate: 15.9 },
]

const departmentStats = [
  { name: 'IT / Tech', referrals: 245, hired: 42, rate: 17.1, trend: 5.2 },
  { name: 'Commercial', referrals: 156, hired: 28, rate: 17.9, trend: 3.1 },
  { name: 'Design', referrals: 89, hired: 14, rate: 15.7, trend: -1.2 },
  { name: 'Data', referrals: 78, hired: 12, rate: 15.4, trend: 2.8 },
  { name: 'Marketing', referrals: 65, hired: 9, rate: 13.8, trend: -0.5 },
  { name: 'RH', referrals: 45, hired: 6, rate: 13.3, trend: 1.5 },
]

const sourceStats = [
  { source: 'Anciens collègues', count: 312, percentage: 42, hired: 58 },
  { source: 'Contacts pro', count: 186, percentage: 25, hired: 32 },
  { source: 'Réseau perso', count: 134, percentage: 18, hired: 18 },
  { source: 'École/Formation', count: 112, percentage: 15, hired: 21 },
]

const timeToHireData = [
  { stage: 'Cooptation → Contact', avgDays: 2.3, target: 2 },
  { stage: 'Contact → Entretien 1', avgDays: 5.1, target: 5 },
  { stage: 'Entretien 1 → Entretien 2', avgDays: 4.8, target: 4 },
  { stage: 'Entretien 2 → Offre', avgDays: 3.2, target: 3 },
  { stage: 'Offre → Acceptation', avgDays: 4.5, target: 5 },
]

export default function AdminAnalytics() {
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year'>('year')

  const maxReferrals = Math.max(...monthlyData.map(d => d.referrals))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Analytics
          </h1>
          <p className="text-slate-600 mt-1">
            Analyse approfondie du programme de cooptation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 rounded-lg p-1">
            {(['month', 'quarter', 'year'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  period === p
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p === 'month' && 'Mois'}
                {p === 'quarter' && 'Trimestre'}
                {p === 'year' && 'Année'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Evolution chart */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <CardTitle>Évolution des cooptations</CardTitle>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-slate-600">Cooptations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-600">Embauchés</span>
            </div>
          </div>
        </div>

        <div className="h-64 flex items-end gap-2">
          {monthlyData.map((data, index) => (
            <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col items-center gap-1" style={{ height: '200px' }}>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.referrals / maxReferrals) * 100}%` }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="w-full bg-indigo-500 rounded-t-sm relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {data.referrals} cooptations
                  </div>
                </motion.div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.hired / maxReferrals) * 100}%` }}
                  transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
                  className="w-full bg-green-500 rounded-t-sm"
                />
              </div>
              <span className="text-xs text-slate-500">{data.month}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department breakdown */}
        <Card>
          <CardTitle className="mb-6">Performance par département</CardTitle>

          <div className="space-y-4">
            {departmentStats.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900">{dept.name}</span>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-slate-500">{dept.referrals} coopt.</span>
                    <span className="font-semibold text-green-600">{dept.hired} emb.</span>
                    <div className="flex items-center gap-1">
                      {dept.trend > 0 ? (
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className={dept.trend > 0 ? 'text-green-600' : 'text-red-600'}>
                        {dept.trend > 0 ? '+' : ''}{dept.trend}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${dept.rate}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${(dept.rate / 20) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">Taux de conversion : {dept.rate}%</p>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Source breakdown */}
        <Card>
          <CardTitle className="mb-6">Sources des cooptations</CardTitle>

          <div className="space-y-4">
            {sourceStats.map((source, index) => (
              <motion.div
                key={source.source}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-white"
                  style={{
                    background: `conic-gradient(#6366f1 ${source.percentage}%, #e2e8f0 0)`
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-indigo-600 text-sm">
                    {source.percentage}%
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{source.source}</p>
                  <p className="text-sm text-slate-500">{source.count} cooptations · {source.hired} embauchés</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Time to hire analysis */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <CardTitle>Analyse du délai de recrutement</CardTitle>
          <Badge variant="info" size="sm">
            <Clock className="w-3 h-3 mr-1" />
            Moy. totale : 19.9 jours
          </Badge>
        </div>

        <div className="space-y-4">
          {timeToHireData.map((stage, index) => {
            const isOverTarget = stage.avgDays > stage.target
            const percentage = (stage.avgDays / 10) * 100

            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">{stage.stage}</span>
                  <div className="flex items-center gap-2 text-sm">
                    <span className={isOverTarget ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}>
                      {stage.avgDays}j
                    </span>
                    <span className="text-slate-400">/ {stage.target}j cible</span>
                  </div>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${isOverTarget ? 'bg-red-500' : 'bg-green-500'}`}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-slate-400"
                    style={{ left: `${(stage.target / 10) * 100}%` }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-600">Dans les temps</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-slate-600">Au-dessus de la cible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-0.5 h-3 bg-slate-400" />
              <span className="text-slate-600">Cible</span>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Exporter les données
          </Button>
        </div>
      </Card>
    </div>
  )
}
