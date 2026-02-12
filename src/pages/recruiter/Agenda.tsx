import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  MapPin,
  User,
  Plus,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock interviews data
const interviews = [
  {
    id: '1',
    candidateName: 'Lucas Bernard',
    job: 'Data Engineer',
    date: '2024-01-22',
    time: '10:00',
    duration: 60,
    type: 'technique',
    location: 'Visio Google Meet',
    isVideo: true,
    interviewer: 'Thomas Martin',
  },
  {
    id: '2',
    candidateName: 'Emma Petit',
    job: 'Commercial B2B',
    date: '2024-01-22',
    time: '14:30',
    duration: 45,
    type: 'final',
    location: 'Bureau Paris - Salle A',
    isVideo: false,
    interviewer: 'Sophie Durant',
  },
  {
    id: '3',
    candidateName: 'Jean Martin',
    job: 'Développeur Full Stack',
    date: '2024-01-23',
    time: '11:00',
    duration: 60,
    type: 'technique',
    location: 'Visio Teams',
    isVideo: true,
    interviewer: 'Pierre Lefebvre',
  },
  {
    id: '4',
    candidateName: 'Sophie Durand',
    job: 'Product Designer',
    date: '2024-01-24',
    time: '09:30',
    duration: 45,
    type: 'culture',
    location: 'Bureau Lyon - Salle B',
    isVideo: false,
    interviewer: 'Marie Dupont',
  },
]

const typeConfig: Record<string, { label: string; variant: 'primary' | 'accent' | 'success' | 'info' }> = {
  technique: { label: 'Technique', variant: 'primary' },
  culture: { label: 'Culture fit', variant: 'accent' },
  final: { label: 'Final', variant: 'success' },
  screening: { label: 'Screening', variant: 'info' },
}

export default function RecruiterAgenda() {
  const [currentWeek, setCurrentWeek] = useState(0)

  const getWeekDays = (offset: number) => {
    const today = new Date()
    const monday = new Date(today)
    monday.setDate(today.getDate() - today.getDay() + 1 + (offset * 7))

    return Array.from({ length: 5 }, (_, i) => {
      const day = new Date(monday)
      day.setDate(monday.getDate() + i)
      return day
    })
  }

  const weekDays = getWeekDays(currentWeek)

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const getInterviewsForDay = (date: Date) => {
    return interviews.filter(i => i.date === formatDate(date))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Agenda des entretiens
          </h1>
          <p className="text-slate-600 mt-1">
            Planifiez et gérez vos entretiens
          </p>
        </div>

        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Planifier un entretien
        </Button>
      </div>

      {/* Week navigation */}
      <Card padding="sm">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>

          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            <span className="font-medium text-slate-900">
              {weekDays[0].toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
              {' - '}
              {weekDays[4].toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>

          <button
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </Card>

      {/* Calendar grid */}
      <div className="grid grid-cols-5 gap-4">
        {weekDays.map((day, dayIndex) => {
          const dayInterviews = getInterviewsForDay(day)
          const isToday = formatDate(day) === formatDate(new Date())

          return (
            <motion.div
              key={dayIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.05 }}
            >
              <Card className={`min-h-[400px] ${isToday ? 'ring-2 ring-blue-500' : ''}`}>
                {/* Day header */}
                <div className={`text-center pb-3 border-b border-slate-100 ${isToday ? 'bg-blue-50 -mx-4 -mt-4 px-4 pt-4 rounded-t-xl' : ''}`}>
                  <p className={`text-xs uppercase tracking-wide ${isToday ? 'text-blue-600 font-semibold' : 'text-slate-500'}`}>
                    {day.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </p>
                  <p className={`text-2xl font-bold ${isToday ? 'text-blue-600' : 'text-slate-900'}`}>
                    {day.getDate()}
                  </p>
                </div>

                {/* Interviews */}
                <div className="mt-3 space-y-2">
                  {dayInterviews.map((interview) => {
                    const config = typeConfig[interview.type]
                    return (
                      <motion.div
                        key={interview.id}
                        whileHover={{ scale: 1.02 }}
                        className="p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-blue-600">{interview.time}</span>
                          <Badge variant={config.variant} size="sm">{config.label}</Badge>
                        </div>
                        <p className="font-medium text-slate-900 text-sm">{interview.candidateName}</p>
                        <p className="text-xs text-slate-500 mb-2">{interview.job}</p>

                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          {interview.isVideo ? (
                            <Video className="w-3 h-3" />
                          ) : (
                            <MapPin className="w-3 h-3" />
                          )}
                          <span className="truncate">{interview.location}</span>
                        </div>

                        <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                          <User className="w-3 h-3" />
                          <span>{interview.interviewer}</span>
                        </div>
                      </motion.div>
                    )
                  })}

                  {dayInterviews.length === 0 && (
                    <div className="text-center py-8 text-slate-300">
                      <Calendar className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-xs">Aucun entretien</p>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Upcoming interviews list */}
      <Card>
        <CardTitle className="mb-4">Prochains entretiens</CardTitle>

        <div className="space-y-3">
          {interviews.slice(0, 5).map((interview, index) => {
            const config = typeConfig[interview.type]
            const date = new Date(interview.date)

            return (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <div className="text-center min-w-[60px]">
                  <p className="text-xs text-slate-500 uppercase">
                    {date.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </p>
                  <p className="text-xl font-bold text-slate-900">{date.getDate()}</p>
                  <p className="text-xs text-slate-500">
                    {date.toLocaleDateString('fr-FR', { month: 'short' })}
                  </p>
                </div>

                <div className="h-12 w-px bg-slate-200" />

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-blue-600">{interview.time}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-sm text-slate-500">{interview.duration} min</span>
                    <Badge variant={config.variant} size="sm">{config.label}</Badge>
                  </div>
                  <p className="font-medium text-slate-900">{interview.candidateName}</p>
                  <p className="text-sm text-slate-500">{interview.job}</p>
                </div>

                <div className="text-right text-sm">
                  <div className="flex items-center gap-1 text-slate-500 mb-1">
                    {interview.isVideo ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                    <span>{interview.isVideo ? 'Visio' : 'Présentiel'}</span>
                  </div>
                  <p className="text-xs text-slate-400">{interview.interviewer}</p>
                </div>

                <Button variant="outline" size="sm">
                  Détails
                </Button>
              </motion.div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
