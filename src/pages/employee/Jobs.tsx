import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  Gift,
  Flame,
  ChevronDown,
  X,
} from 'lucide-react'
import { Card, Button, Badge, Input } from '../../components/ui'

// Mock jobs data
const allJobs = [
  {
    id: '1',
    title: 'Développeur Full Stack Senior',
    department: 'IT / Tech',
    location: 'Paris',
    type: 'CDI',
    description: 'Rejoignez notre équipe tech pour développer des solutions innovantes.',
    referralBonus: 2000,
    postedAt: '2024-01-10',
    isHot: true,
    matchScore: 95,
    matchingKeywords: ['React', 'Node.js', 'TypeScript'],
  },
  {
    id: '2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Lyon',
    type: 'CDI',
    description: 'Concevez des expériences utilisateur exceptionnelles.',
    referralBonus: 1500,
    postedAt: '2024-01-08',
    isHot: false,
    matchScore: 82,
    matchingKeywords: ['Figma', 'UX', 'Design System'],
  },
  {
    id: '3',
    title: 'Data Engineer',
    department: 'Data',
    location: 'Paris',
    type: 'CDI',
    description: 'Construisez notre infrastructure data de demain.',
    referralBonus: 1800,
    postedAt: '2024-01-12',
    isHot: true,
    matchScore: 78,
    matchingKeywords: ['Python', 'Spark', 'AWS'],
  },
  {
    id: '4',
    title: 'Chef de Projet Digital',
    department: 'Marketing',
    location: 'Bordeaux',
    type: 'CDI',
    description: 'Pilotez nos projets de transformation digitale.',
    referralBonus: 1200,
    postedAt: '2024-01-05',
    isHot: false,
    matchScore: 65,
    matchingKeywords: ['Agile', 'Digital', 'Gestion de projet'],
  },
  {
    id: '5',
    title: 'Commercial B2B',
    department: 'Commercial',
    location: 'Paris',
    type: 'CDI',
    description: 'Développez notre portefeuille clients grands comptes.',
    referralBonus: 1500,
    postedAt: '2024-01-11',
    isHot: true,
    matchScore: 45,
    matchingKeywords: ['Vente', 'B2B', 'Négociation'],
  },
]

const departments = ['Tous', 'IT / Tech', 'Design', 'Data', 'Marketing', 'Commercial', 'RH', 'Finance']
const locations = ['Toutes', 'Paris', 'Lyon', 'Bordeaux', 'Marseille', 'Remote']
const contractTypes = ['Tous', 'CDI', 'CDD', 'Stage', 'Alternance']

export default function Jobs() {
  const [search, setSearch] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('Tous')
  const [selectedLocation, setSelectedLocation] = useState('Toutes')
  const [selectedType, setSelectedType] = useState('Tous')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState<'match' | 'date' | 'bonus'>('match')

  // Filter and sort jobs
  const filteredJobs = allJobs
    .filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.department.toLowerCase().includes(search.toLowerCase())
      const matchesDept = selectedDepartment === 'Tous' || job.department === selectedDepartment
      const matchesLocation = selectedLocation === 'Toutes' || job.location === selectedLocation
      const matchesType = selectedType === 'Tous' || job.type === selectedType
      return matchesSearch && matchesDept && matchesLocation && matchesType
    })
    .sort((a, b) => {
      if (sortBy === 'match') return b.matchScore - a.matchScore
      if (sortBy === 'bonus') return b.referralBonus - a.referralBonus
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    })

  const activeFiltersCount = [selectedDepartment, selectedLocation, selectedType]
    .filter((f) => !['Tous', 'Toutes'].includes(f)).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Offres ouvertes à la cooptation
        </h1>
        <p className="text-slate-600 mt-1">
          {filteredJobs.length} offre{filteredJobs.length > 1 ? 's' : ''} disponible{filteredJobs.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Search and filters */}
      <Card padding="sm">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <Input
              placeholder="Rechercher un poste, département..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-5 h-5" />}
              rightIcon={search && (
                <button onClick={() => setSearch('')}>
                  <X className="w-4 h-4 hover:text-slate-700" />
                </button>
              )}
            />
          </div>

          {/* Filter toggle */}
          <Button
            variant={showFilters || activeFiltersCount > 0 ? 'primary' : 'secondary'}
            onClick={() => setShowFilters(!showFilters)}
            leftIcon={<Filter className="w-5 h-5" />}
          >
            Filtres
            {activeFiltersCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-white/20 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </Button>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'match' | 'date' | 'bonus')}
              className="appearance-none bg-slate-100 rounded-xl px-4 py-3 pr-10 text-sm font-medium text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
            >
              <option value="match">Pertinence</option>
              <option value="date">Plus récent</option>
              <option value="bonus">Prime max</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Expanded filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Department */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Département
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        onClick={() => setSelectedDepartment(dept)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedDepartment === dept
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Localisation
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => setSelectedLocation(loc)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedLocation === loc
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contract type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Type de contrat
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {contractTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedType === type
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
            <Card hover padding="none">
              <Link to={`/refer/${job.id}`} className="block p-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Match score indicator */}
                  <div className="hidden sm:flex flex-col items-center justify-center w-16">
                    <div className="relative w-14 h-14">
                      <svg className="w-14 h-14 transform -rotate-90">
                        <circle
                          cx="28"
                          cy="28"
                          r="24"
                          strokeWidth="4"
                          stroke="#E2E8F0"
                          fill="none"
                        />
                        <circle
                          cx="28"
                          cy="28"
                          r="24"
                          strokeWidth="4"
                          stroke={job.matchScore >= 80 ? '#10B981' : job.matchScore >= 50 ? '#F59E0B' : '#94A3B8'}
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={`${(job.matchScore / 100) * 150.8} 150.8`}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-900">
                        {job.matchScore}%
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1">Match</span>
                  </div>

                  {/* Job info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <h3 className="text-lg font-semibold text-slate-900 hover:text-primary-600 transition-colors">
                        {job.title}
                      </h3>
                      {job.isHot && (
                        <Badge variant="danger" size="sm">
                          <Flame className="w-3 h-3 mr-1" />
                          Urgent
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <Badge variant="default" size="sm">{job.type}</Badge>
                    </div>

                    <p className="text-sm text-slate-600 mt-2 line-clamp-1">
                      {job.description}
                    </p>

                    {/* Matching keywords */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {job.matchingKeywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="px-2 py-0.5 bg-primary-50 text-primary-700 text-xs rounded-full"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bonus and CTA */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2">
                    <div className="flex items-center gap-1 text-lg font-bold text-success-600">
                      <Gift className="w-5 h-5" />
                      {job.referralBonus}€
                    </div>
                    <Button size="sm">
                      Coopter
                    </Button>
                  </div>
                </div>
              </Link>
            </Card>
          </motion.div>
        ))}

        {filteredJobs.length === 0 && (
          <Card className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">Aucune offre trouvée</p>
            <p className="text-sm text-slate-500 mt-1">
              Essayez d'ajuster vos filtres
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearch('')
                setSelectedDepartment('Tous')
                setSelectedLocation('Toutes')
                setSelectedType('Tous')
              }}
            >
              Réinitialiser les filtres
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
