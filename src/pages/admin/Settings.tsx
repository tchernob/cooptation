import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Settings,
  Gift,
  Trophy,
  Mail,
  Bell,
  Shield,
  Palette,
  Zap,
  Save,
  RefreshCw,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button, Input } from '../../components/ui'

const badgeDefinitions = [
  { id: 'first', icon: '🌱', name: 'Premier Pas', description: 'Première cooptation', condition: '1 cooptation' },
  { id: 'rising', icon: '⭐', name: 'Rising Star', description: '3+ cooptations', condition: '3 cooptations' },
  { id: 'fire', icon: '🔥', name: 'On Fire', description: '5 cooptations/mois', condition: '5/mois' },
  { id: 'champion', icon: '🏆', name: 'Champion', description: '1+ embauche', condition: '1 embauche' },
  { id: 'legend', icon: '👑', name: 'Légende', description: '5+ embauches', condition: '5 embauches' },
  { id: 'sniper', icon: '🎯', name: 'Sniper', description: 'Taux > 50%', condition: '>50% conversion' },
]

const levelDefinitions = [
  { level: 1, name: 'Débutant', minPoints: 0, color: 'slate' },
  { level: 2, name: 'Confirmé', minPoints: 500, color: 'blue' },
  { level: 3, name: 'Expert', minPoints: 1500, color: 'purple' },
  { level: 4, name: 'Master', minPoints: 3000, color: 'amber' },
  { level: 5, name: 'Légende', minPoints: 5000, color: 'gradient' },
]

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('general')
  const [settings, setSettings] = useState({
    defaultBonus: 1500,
    bonusDelay: 90,
    pointsPerReferral: 100,
    pointsPerHire: 500,
    emailNotifications: true,
    weeklyReport: true,
    autoReminders: true,
  })

  const sections = [
    { id: 'general', label: 'Général', icon: Settings },
    { id: 'rewards', label: 'Récompenses', icon: Gift },
    { id: 'gamification', label: 'Gamification', icon: Trophy },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Paramètres du programme
        </h1>
        <p className="text-slate-600 mt-1">
          Configurez les règles et les récompenses du programme de cooptation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                activeSection === section.id
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'hover:bg-slate-50 text-slate-600'
              }`}
            >
              <section.icon className="w-5 h-5" />
              <span className="font-medium">{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'general' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardTitle className="mb-6">Paramètres généraux</CardTitle>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Prime de cooptation par défaut
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={settings.defaultBonus}
                        onChange={(e) => setSettings({ ...settings, defaultBonus: Number(e.target.value) })}
                        className="max-w-xs"
                      />
                      <span className="text-slate-500">€</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                      Montant appliqué par défaut aux nouvelles offres
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Délai avant versement de la prime
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={settings.bonusDelay}
                        onChange={(e) => setSettings({ ...settings, bonusDelay: Number(e.target.value) })}
                        className="max-w-xs"
                      />
                      <span className="text-slate-500">jours après embauche</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                      Période probatoire avant le versement de la prime
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Button>
                      <Save className="w-4 h-4 mr-2" />
                      Enregistrer les modifications
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'rewards' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardTitle className="mb-6">Système de points</CardTitle>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Points par cooptation soumise
                      </label>
                      <Input
                        type="number"
                        value={settings.pointsPerReferral}
                        onChange={(e) => setSettings({ ...settings, pointsPerReferral: Number(e.target.value) })}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Points par embauche réussie
                      </label>
                      <Input
                        type="number"
                        value={settings.pointsPerHire}
                        onChange={(e) => setSettings({ ...settings, pointsPerHire: Number(e.target.value) })}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <h4 className="font-medium text-slate-900 mb-3">Barème actuel</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Cooptation soumise</span>
                        <span className="font-medium text-indigo-600">+{settings.pointsPerReferral} pts</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Candidat contacté</span>
                        <span className="font-medium text-indigo-600">+50 pts</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Entretien passé</span>
                        <span className="font-medium text-indigo-600">+100 pts</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Embauche réussie</span>
                        <span className="font-medium text-green-600">+{settings.pointsPerHire} pts</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Button>
                      <Save className="w-4 h-4 mr-2" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'gamification' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card>
                <CardTitle className="mb-6">Badges</CardTitle>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {badgeDefinitions.map((badge) => (
                    <div
                      key={badge.id}
                      className="p-4 bg-slate-50 rounded-xl border-2 border-transparent hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <p className="font-semibold text-slate-900">{badge.name}</p>
                      <p className="text-sm text-slate-500">{badge.description}</p>
                      <Badge variant="default" size="sm" className="mt-2">
                        {badge.condition}
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <Button variant="outline">
                    <Zap className="w-4 h-4 mr-2" />
                    Ajouter un badge
                  </Button>
                </div>
              </Card>

              <Card>
                <CardTitle className="mb-6">Niveaux</CardTitle>

                <div className="space-y-3">
                  {levelDefinitions.map((level) => (
                    <div
                      key={level.level}
                      className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl"
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                        level.color === 'gradient'
                          ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                          : `bg-${level.color}-500`
                      }`}>
                        {level.level}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{level.name}</p>
                        <p className="text-sm text-slate-500">
                          À partir de {level.minPoints.toLocaleString()} points
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        Modifier
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardTitle className="mb-6">Notifications</CardTitle>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="font-medium text-slate-900">Notifications email</p>
                        <p className="text-sm text-slate-500">Envoyer des emails aux cooptants</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <RefreshCw className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="font-medium text-slate-900">Rapport hebdomadaire</p>
                        <p className="text-sm text-slate-500">Envoyer un résumé aux admins chaque lundi</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.weeklyReport}
                        onChange={(e) => setSettings({ ...settings, weeklyReport: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-slate-500" />
                      <div>
                        <p className="font-medium text-slate-900">Relances automatiques</p>
                        <p className="text-sm text-slate-500">Relancer les cooptants inactifs après 30 jours</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoReminders}
                        onChange={(e) => setSettings({ ...settings, autoReminders: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Button>
                      <Save className="w-4 h-4 mr-2" />
                      Enregistrer
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
