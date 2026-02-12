import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Flame,
  Users,
  CheckCircle,
  MoreVertical,
  MapPin,
  Briefcase,
  Gift,
  X,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button, Input } from '../../components/ui'

// Mock jobs data
const mockJobs = [
  {
    id: 'job-1',
    title: 'Développeur Full Stack Senior',
    department: 'IT / Tech',
    location: 'Paris',
    type: 'CDI',
    referralBonus: 2000,
    isHot: true,
    isActive: true,
    referrals: 24,
    hired: 5,
    createdAt: '2024-01-01',
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Lyon',
    type: 'CDI',
    referralBonus: 1500,
    isHot: false,
    isActive: true,
    referrals: 18,
    hired: 3,
    createdAt: '2024-01-05',
  },
  {
    id: 'job-3',
    title: 'Data Engineer',
    department: 'Data',
    location: 'Paris',
    type: 'CDI',
    referralBonus: 1800,
    isHot: true,
    isActive: true,
    referrals: 12,
    hired: 2,
    createdAt: '2024-01-10',
  },
  {
    id: 'job-4',
    title: 'Commercial B2B',
    department: 'Commercial',
    location: 'Paris',
    type: 'CDI',
    referralBonus: 1500,
    isHot: true,
    isActive: true,
    referrals: 15,
    hired: 4,
    createdAt: '2024-01-08',
  },
  {
    id: 'job-5',
    title: 'Chef de Projet Digital',
    department: 'Marketing',
    location: 'Bordeaux',
    type: 'CDI',
    referralBonus: 1200,
    isHot: false,
    isActive: false,
    referrals: 8,
    hired: 1,
    createdAt: '2023-12-15',
  },
]

const departments = ['Tous', 'IT / Tech', 'Design', 'Data', 'Commercial', 'Marketing', 'RH']

export default function AdminJobs() {
  const [search, setSearch] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('Tous')
  const [showInactive, setShowInactive] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<typeof mockJobs[0] | null>(null)

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase())
    const matchesDepartment = selectedDepartment === 'Tous' || job.department === selectedDepartment
    const matchesActive = showInactive || job.isActive
    return matchesSearch && matchesDepartment && matchesActive
  })

  const stats = {
    total: mockJobs.length,
    active: mockJobs.filter(j => j.isActive).length,
    hot: mockJobs.filter(j => j.isHot).length,
    totalReferrals: mockJobs.reduce((sum, j) => sum + j.referrals, 0),
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Gestion des offres
          </h1>
          <p className="text-slate-600 mt-1">
            Créez et gérez les postes ouverts à la cooptation
          </p>
        </div>

        <Button onClick={() => { setEditingJob(null); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle offre
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total offres', value: stats.total, icon: Briefcase, color: 'slate' },
          { label: 'Offres actives', value: stats.active, icon: Eye, color: 'green' },
          { label: 'Offres urgentes', value: stats.hot, icon: Flame, color: 'orange' },
          { label: 'Cooptations reçues', value: stats.totalReferrals, icon: Users, color: 'indigo' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Rechercher une offre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-5 h-5" />}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowInactive(!showInactive)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
              showInactive
                ? 'bg-slate-200 text-slate-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {showInactive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            Inactives
          </button>
        </div>
      </Card>

      {/* Jobs list */}
      <div className="space-y-4">
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card padding="none" className={`overflow-hidden ${!job.isActive ? 'opacity-60' : ''}`}>
              <div className="p-4">
                <div className="flex items-center gap-4">
                  {/* Job icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    job.isHot ? 'bg-orange-100' : 'bg-slate-100'
                  }`}>
                    {job.isHot ? (
                      <Flame className="w-6 h-6 text-orange-500" />
                    ) : (
                      <Briefcase className="w-6 h-6 text-slate-500" />
                    )}
                  </div>

                  {/* Job info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-slate-900">{job.title}</h3>
                      {job.isHot && <Badge variant="warning" size="sm">Urgent</Badge>}
                      {!job.isActive && <Badge variant="default" size="sm">Inactive</Badge>}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <span>{job.department}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                      <span>•</span>
                      <span>{job.type}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-lg font-bold text-slate-900">{job.referrals}</p>
                      <p className="text-xs text-slate-500">Cooptations</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-green-600">{job.hired}</p>
                      <p className="text-xs text-slate-500">Embauchés</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-indigo-600">{job.referralBonus}€</p>
                      <p className="text-xs text-slate-500">Prime</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { setEditingJob(job); setIsModalOpen(true); }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {filteredJobs.length === 0 && (
          <Card className="text-center py-12">
            <Briefcase className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-600">Aucune offre trouvée</p>
          </Card>
        )}
      </div>

      {/* Modal for creating/editing job */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-display font-bold text-slate-900">
                  {editingJob ? 'Modifier l\'offre' : 'Nouvelle offre'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Titre du poste *
                  </label>
                  <Input
                    placeholder="Ex: Développeur Full Stack Senior"
                    defaultValue={editingJob?.title}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Département *
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      defaultValue={editingJob?.department}
                    >
                      {departments.filter(d => d !== 'Tous').map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Localisation *
                    </label>
                    <Input
                      placeholder="Ex: Paris"
                      defaultValue={editingJob?.location}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Type de contrat
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      defaultValue={editingJob?.type || 'CDI'}
                    >
                      <option value="CDI">CDI</option>
                      <option value="CDD">CDD</option>
                      <option value="Stage">Stage</option>
                      <option value="Alternance">Alternance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Prime de cooptation (€)
                    </label>
                    <Input
                      type="number"
                      placeholder="Ex: 1500"
                      defaultValue={editingJob?.referralBonus}
                      leftIcon={<Gift className="w-5 h-5" />}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Description du poste
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[120px]"
                    placeholder="Décrivez le poste, les missions, l'équipe..."
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      defaultChecked={editingJob?.isHot}
                    />
                    <span className="text-sm text-slate-700">Marquer comme urgent</span>
                    <Flame className="w-4 h-4 text-orange-500" />
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      defaultChecked={editingJob?.isActive ?? true}
                    />
                    <span className="text-sm text-slate-700">Offre active</span>
                  </label>
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Annuler
                </Button>
                <Button onClick={() => setIsModalOpen(false)}>
                  {editingJob ? 'Enregistrer' : 'Créer l\'offre'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
