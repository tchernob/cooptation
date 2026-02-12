import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  TrendingUp,
  TrendingDown,
  Trophy,
  AlertTriangle,
  Mail,
  Star,
  Activity,
  UserX,
  UserCheck,
  Zap,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock engagement data
const engagementStats = {
  totalEmployees: 450,
  activeReferrers: 89,
  participationRate: 19.8,
  avgReferralsPerUser: 1.7,
  newReferrersThisMonth: 12,
  inactiveWarnings: 23,
}

const topReferrers = [
  { id: '1', name: 'Marie Dupont', department: 'IT / Tech', referrals: 12, hired: 4, points: 2850, trend: 5 },
  { id: '2', name: 'Thomas Roux', department: 'Commercial', referrals: 9, hired: 3, points: 2100, trend: 2 },
  { id: '3', name: 'Julie Martin', department: 'Design', referrals: 8, hired: 2, points: 1600, trend: -1 },
  { id: '4', name: 'Pierre Bernard', department: 'Data', referrals: 7, hired: 2, points: 1450, trend: 3 },
  { id: '5', name: 'Sophie Petit', department: 'Marketing', referrals: 6, hired: 1, points: 950, trend: 0 },
]

const inactiveUsers = [
  { id: '1', name: 'Lucas Martin', department: 'IT / Tech', lastActive: '45 jours', hadReferrals: true },
  { id: '2', name: 'Emma Durand', department: 'RH', lastActive: '38 jours', hadReferrals: false },
  { id: '3', name: 'Antoine Lefebvre', department: 'Finance', lastActive: '52 jours', hadReferrals: true },
  { id: '4', name: 'Camille Moreau', department: 'Opérations', lastActive: '41 jours', hadReferrals: false },
]

const departmentEngagement = [
  { name: 'IT / Tech', employees: 85, active: 24, rate: 28.2 },
  { name: 'Commercial', employees: 65, active: 18, rate: 27.7 },
  { name: 'Design', employees: 35, active: 9, rate: 25.7 },
  { name: 'Data', employees: 40, active: 10, rate: 25.0 },
  { name: 'Marketing', employees: 55, active: 12, rate: 21.8 },
  { name: 'RH', employees: 30, active: 5, rate: 16.7 },
  { name: 'Finance', employees: 45, active: 6, rate: 13.3 },
  { name: 'Opérations', employees: 95, active: 5, rate: 5.3 },
]

export default function AdminEngagement() {
  const [selectedTab, setSelectedTab] = useState<'top' | 'inactive' | 'departments'>('top')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Engagement des collaborateurs
          </h1>
          <p className="text-slate-600 mt-1">
            Suivez et stimulez la participation au programme
          </p>
        </div>

        <Button>
          <Mail className="w-4 h-4 mr-2" />
          Campagne de relance
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Collaborateurs', value: engagementStats.totalEmployees, icon: Users, color: 'slate' },
          { label: 'Cooptants actifs', value: engagementStats.activeReferrers, icon: UserCheck, color: 'green' },
          { label: 'Taux participation', value: `${engagementStats.participationRate}%`, icon: Activity, color: 'indigo' },
          { label: 'Moy. cooptations', value: engagementStats.avgReferralsPerUser, icon: Zap, color: 'amber' },
          { label: 'Nouveaux ce mois', value: engagementStats.newReferrersThisMonth, icon: TrendingUp, color: 'blue' },
          { label: 'À relancer', value: engagementStats.inactiveWarnings, icon: AlertTriangle, color: 'red' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card>
              <div className={`p-2 rounded-lg bg-${stat.color}-100 w-fit mb-2`}>
                <stat.icon className={`w-4 h-4 text-${stat.color}-600`} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {[
          { id: 'top', label: 'Top cooptants', icon: Trophy },
          { id: 'inactive', label: 'Utilisateurs inactifs', icon: UserX },
          { id: 'departments', label: 'Par département', icon: Users },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
              selectedTab === tab.id
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {selectedTab === 'top' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Meilleurs cooptants</CardTitle>
            <Badge variant="primary" size="sm">Ce trimestre</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="pb-3 pr-4">Rang</th>
                  <th className="pb-3 pr-4">Collaborateur</th>
                  <th className="pb-3 pr-4 text-center">Cooptations</th>
                  <th className="pb-3 pr-4 text-center">Embauchés</th>
                  <th className="pb-3 pr-4 text-center">Points</th>
                  <th className="pb-3 text-center">Tendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topReferrers.map((referrer, index) => (
                  <motion.tr
                    key={referrer.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-slate-50"
                  >
                    <td className="py-4 pr-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-amber-100 text-amber-700' :
                        index === 1 ? 'bg-slate-200 text-slate-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                          {referrer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{referrer.name}</p>
                          <p className="text-xs text-slate-500">{referrer.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-center font-medium text-slate-900">
                      {referrer.referrals}
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <Badge variant="success" size="sm">{referrer.hired}</Badge>
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <span className="font-bold text-indigo-600">{referrer.points.toLocaleString()}</span>
                    </td>
                    <td className="py-4 text-center">
                      {referrer.trend > 0 ? (
                        <span className="flex items-center justify-center gap-1 text-green-600">
                          <TrendingUp className="w-4 h-4" />
                          +{referrer.trend}
                        </span>
                      ) : referrer.trend < 0 ? (
                        <span className="flex items-center justify-center gap-1 text-red-600">
                          <TrendingDown className="w-4 h-4" />
                          {referrer.trend}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {selectedTab === 'inactive' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <CardTitle>Utilisateurs inactifs</CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                Collaborateurs n'ayant pas coopté depuis plus de 30 jours
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Mail className="w-4 h-4 mr-2" />
              Relancer tous
            </Button>
          </div>

          <div className="space-y-3">
            {inactiveUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl"
              >
                <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-white font-bold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>

                <div className="flex-1">
                  <p className="font-medium text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.department}</p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-600">Dernière activité</p>
                  <p className="font-medium text-red-600">{user.lastActive}</p>
                </div>

                <div>
                  {user.hadReferrals ? (
                    <Badge variant="warning" size="sm">A déjà coopté</Badge>
                  ) : (
                    <Badge variant="default" size="sm">Jamais coopté</Badge>
                  )}
                </div>

                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4 mr-1" />
                  Relancer
                </Button>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {selectedTab === 'departments' && (
        <Card>
          <CardTitle className="mb-6">Engagement par département</CardTitle>

          <div className="space-y-4">
            {departmentEngagement.sort((a, b) => b.rate - a.rate).map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-slate-900">{dept.name}</span>
                    <span className="text-sm text-slate-500">
                      {dept.active} / {dept.employees} collaborateurs
                    </span>
                  </div>
                  <span className={`font-bold ${
                    dept.rate >= 25 ? 'text-green-600' :
                    dept.rate >= 15 ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {dept.rate}%
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${dept.rate}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${
                      dept.rate >= 25 ? 'bg-green-500' :
                      dept.rate >= 15 ? 'bg-amber-500' :
                      'bg-red-500'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-600">≥ 25%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-slate-600">15-25%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-slate-600">&lt; 15%</span>
                </div>
              </div>
              <p className="text-slate-500">
                Objectif : 25% de participation
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
