import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Trophy,
  Medal,
  Crown,
  TrendingUp,
  TrendingDown,
  Minus,
  Star,
  Flame,
  Target,
  Users,
  Sparkles,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button, LevelBadge, PointsBadge } from '../../components/ui'
import { useAuthStore } from '../../stores/authStore'

// Mock leaderboard data
const leaderboardData = [
  { id: '1', name: 'Marie Dupont', department: 'IT / Tech', points: 2850, level: 5, referrals: 12, hired: 4, change: 0, badges: ['🏆', '🔥', '🎯'] },
  { id: '2', name: 'Thomas Roux', department: 'Commercial', points: 2100, level: 4, referrals: 9, hired: 3, change: 1, badges: ['🏆', '⭐'] },
  { id: '3', name: 'Julie Martin', department: 'Design', points: 1600, level: 3, referrals: 8, hired: 2, change: -1, badges: ['⭐', '🌱'] },
  { id: '4', name: 'Pierre Bernard', department: 'Data', points: 1450, level: 3, referrals: 7, hired: 2, change: 2, badges: ['⭐'] },
  { id: '5', name: 'Sophie Petit', department: 'Marketing', points: 950, level: 2, referrals: 6, hired: 1, change: 0, badges: ['🌱'] },
  { id: '6', name: 'Lucas Martin', department: 'IT / Tech', points: 850, level: 2, referrals: 5, hired: 1, change: 3, badges: ['🌱'] },
  { id: '7', name: 'Emma Durand', department: 'RH', points: 700, level: 2, referrals: 4, hired: 1, change: -2, badges: ['🌱'] },
  { id: '8', name: 'Antoine Lefebvre', department: 'Finance', points: 550, level: 1, referrals: 3, hired: 0, change: 1, badges: [] },
  { id: '9', name: 'Camille Moreau', department: 'Opérations', points: 400, level: 1, referrals: 2, hired: 0, change: 0, badges: [] },
  { id: '10', name: 'Hugo Robert', department: 'IT / Tech', points: 250, level: 1, referrals: 1, hired: 0, change: 4, badges: [] },
]

const badges = [
  { id: 'first', icon: '🌱', name: 'Premier Pas', description: 'Première cooptation', color: 'bg-green-100' },
  { id: 'rising', icon: '⭐', name: 'Rising Star', description: '3+ cooptations', color: 'bg-amber-100' },
  { id: 'fire', icon: '🔥', name: 'On Fire', description: '5 cooptations/mois', color: 'bg-orange-100' },
  { id: 'champion', icon: '🏆', name: 'Champion', description: '1+ embauche', color: 'bg-yellow-100' },
  { id: 'legend', icon: '👑', name: 'Légende', description: '5+ embauches', color: 'bg-purple-100' },
  { id: 'sniper', icon: '🎯', name: 'Sniper', description: 'Taux > 50%', color: 'bg-red-100' },
]

export default function Leaderboard() {
  const { user } = useAuthStore()
  const [filter, setFilter] = useState<'all' | 'department'>('all')
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null)

  // Find current user's rank
  const userRank = leaderboardData.findIndex((u) => u.id === user?.id) + 1

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Classement des cooptants
          </h1>
          <p className="text-slate-600 mt-1">
            Les meilleurs ambassadeurs de l'entreprise
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            Global
          </Button>
          <Button
            variant={filter === 'department' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter('department')}
          >
            Mon département
          </Button>
        </div>
      </div>

      {/* Podium - Top 3 */}
      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {/* 2nd place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="pt-8"
        >
          <Card className="text-center relative overflow-visible">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-2xl shadow-lg">
                🥈
              </div>
            </div>
            <div className="pt-8 pb-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold text-lg mb-3">
                {leaderboardData[1].name.split(' ').map((n) => n[0]).join('')}
              </div>
              <p className="font-semibold text-slate-900">{leaderboardData[1].name}</p>
              <p className="text-xs text-slate-500">{leaderboardData[1].department}</p>
              <div className="mt-3">
                <PointsBadge points={leaderboardData[1].points} size="sm" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* 1st place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="text-center relative overflow-visible bg-gradient-to-b from-amber-50 to-white border-amber-200">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-3xl shadow-xl"
              >
                👑
              </motion.div>
            </div>
            <div className="pt-10 pb-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center text-white font-bold text-xl mb-3 ring-4 ring-amber-200">
                {leaderboardData[0].name.split(' ').map((n) => n[0]).join('')}
              </div>
              <p className="font-bold text-lg text-slate-900">{leaderboardData[0].name}</p>
              <p className="text-sm text-slate-500">{leaderboardData[0].department}</p>
              <div className="mt-3 flex justify-center gap-2">
                <PointsBadge points={leaderboardData[0].points} />
                <LevelBadge level={leaderboardData[0].level} size="sm" />
              </div>
              <div className="flex justify-center gap-1 mt-3">
                {leaderboardData[0].badges.map((badge, i) => (
                  <span key={i} className="text-xl">{badge}</span>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* 3rd place */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="pt-12"
        >
          <Card className="text-center relative overflow-visible">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-300 to-orange-400 flex items-center justify-center text-2xl shadow-lg">
                🥉
              </div>
            </div>
            <div className="pt-8 pb-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-energy-400 flex items-center justify-center text-white font-bold mb-3">
                {leaderboardData[2].name.split(' ').map((n) => n[0]).join('')}
              </div>
              <p className="font-semibold text-slate-900">{leaderboardData[2].name}</p>
              <p className="text-xs text-slate-500">{leaderboardData[2].department}</p>
              <div className="mt-3">
                <PointsBadge points={leaderboardData[2].points} size="sm" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Badges legend */}
      <Card>
        <CardTitle className="mb-4">Badges à débloquer</CardTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              whileHover={{ scale: 1.05 }}
              className={`p-3 rounded-xl ${badge.color} text-center cursor-default`}
              onMouseEnter={() => setHoveredBadge(badge.id)}
              onMouseLeave={() => setHoveredBadge(null)}
            >
              <div className="text-3xl mb-1">{badge.icon}</div>
              <p className="font-medium text-sm text-slate-900">{badge.name}</p>
              <AnimatePresence>
                {hoveredBadge === badge.id && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-slate-600 mt-1"
                  >
                    {badge.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Full leaderboard */}
      <Card>
        <CardTitle className="mb-6">Classement complet</CardTitle>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="pb-3 pr-4 w-16">Rang</th>
                <th className="pb-3 pr-4">Collaborateur</th>
                <th className="pb-3 pr-4 text-center">Niveau</th>
                <th className="pb-3 pr-4 text-center">Cooptations</th>
                <th className="pb-3 pr-4 text-center">Embauchés</th>
                <th className="pb-3 pr-4 text-center">Badges</th>
                <th className="pb-3 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaderboardData.map((person, index) => {
                const isCurrentUser = person.id === user?.id

                return (
                  <motion.tr
                    key={person.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={isCurrentUser ? 'bg-primary-50' : 'hover:bg-slate-50'}
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${
                          index === 0 ? 'text-amber-500' :
                          index === 1 ? 'text-slate-400' :
                          index === 2 ? 'text-orange-400' :
                          'text-slate-600'
                        }`}>
                          #{index + 1}
                        </span>
                        {person.change !== 0 && (
                          <span className={`flex items-center text-xs ${
                            person.change > 0 ? 'text-success-500' : 'text-red-500'
                          }`}>
                            {person.change > 0 ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
                            )}
                            {Math.abs(person.change)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                          isCurrentUser
                            ? 'bg-gradient-to-br from-primary-500 to-energy-500 ring-2 ring-primary-300'
                            : 'bg-gradient-to-br from-primary-400 to-energy-400'
                        }`}>
                          {person.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className={`font-medium ${isCurrentUser ? 'text-primary-700' : 'text-slate-900'}`}>
                            {person.name}
                            {isCurrentUser && <span className="ml-2 text-xs text-primary-500">(vous)</span>}
                          </p>
                          <p className="text-xs text-slate-500">{person.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <LevelBadge level={person.level} size="sm" />
                    </td>
                    <td className="py-4 pr-4 text-center font-medium text-slate-900">
                      {person.referrals}
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <Badge variant="success" size="sm">{person.hired}</Badge>
                    </td>
                    <td className="py-4 pr-4 text-center">
                      <div className="flex justify-center gap-1">
                        {person.badges.length > 0 ? (
                          person.badges.map((badge, i) => (
                            <span key={i} className="text-lg">{badge}</span>
                          ))
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <PointsBadge points={person.points} size="sm" />
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
