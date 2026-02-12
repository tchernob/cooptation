import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  CheckCircle,
  Clock,
  MessageSquare,
  Calendar,
  MapPin,
  User,
  Mail,
  Phone,
} from 'lucide-react'
import { Card, Badge, Button } from '../../components/ui'

// Mock application data
const mockApplication = {
  id: 'app-1',
  jobTitle: 'Développeur Full Stack Senior',
  department: 'IT / Tech',
  location: 'Paris',
  appliedAt: '2024-01-15',
  status: 'interviewing',
  referrer: {
    firstName: 'Marie',
    lastName: 'Dupont',
  },
  timeline: [
    {
      id: 1,
      status: 'applied',
      label: 'Candidature reçue',
      date: '15 janvier 2024',
      completed: true,
      description: 'Votre candidature a été enregistrée',
    },
    {
      id: 2,
      status: 'reviewing',
      label: 'En cours d\'examen',
      date: '17 janvier 2024',
      completed: true,
      description: 'L\'équipe RH examine votre profil',
    },
    {
      id: 3,
      status: 'phone_screen',
      label: 'Entretien téléphonique',
      date: '20 janvier 2024',
      completed: true,
      description: 'Entretien de 30min avec Sophie (RH)',
    },
    {
      id: 4,
      status: 'interviewing',
      label: 'Entretiens techniques',
      date: '25 janvier 2024',
      completed: false,
      current: true,
      description: 'Entretien prévu avec l\'équipe tech',
      action: {
        type: 'calendar',
        label: 'Voir le calendrier',
        details: {
          date: '25 janvier 2024 à 14h00',
          location: 'Visioconférence Google Meet',
          with: 'Thomas M. (Lead Dev) et Julie R. (CTO)',
        },
      },
    },
    {
      id: 5,
      status: 'offer',
      label: 'Proposition',
      date: null,
      completed: false,
    },
  ],
  contacts: [
    {
      name: 'Sophie Martin',
      role: 'Talent Acquisition',
      email: 'sophie.martin@company.com',
      phone: '+33 1 23 45 67 89',
    },
  ],
}

const statusConfig: Record<string, { label: string; color: string }> = {
  applied: { label: 'Candidature reçue', color: 'info' },
  reviewing: { label: 'En cours d\'examen', color: 'warning' },
  phone_screen: { label: 'Entretien téléphonique', color: 'primary' },
  interviewing: { label: 'Entretiens en cours', color: 'primary' },
  offer: { label: 'Proposition', color: 'success' },
  hired: { label: 'Embauché', color: 'success' },
  rejected: { label: 'Non retenu', color: 'danger' },
}

export default function CandidateStatus() {
  const [showCalendarDetails, setShowCalendarDetails] = useState(false)
  const currentStatus = statusConfig[mockApplication.status]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-energy-50/20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-slate-900">Coopt</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Status header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white border-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-white/80 text-sm">Votre candidature pour</p>
                <h1 className="text-2xl font-display font-bold">{mockApplication.jobTitle}</h1>
                <div className="flex items-center gap-3 mt-2 text-white/80 text-sm">
                  <span>{mockApplication.department}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {mockApplication.location}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <Badge
                  variant={currentStatus.color as 'primary' | 'success' | 'warning' | 'danger' | 'info'}
                  size="lg"
                  className="bg-white/20 text-white"
                >
                  {currentStatus.label}
                </Badge>
                <p className="text-white/60 text-sm mt-2">
                  Recommandé par {mockApplication.referrer.firstName} {mockApplication.referrer.lastName}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card>
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Suivi de votre candidature</h2>

              <div className="space-y-6">
                {mockApplication.timeline.map((step, index) => (
                  <div key={step.id} className="relative">
                    {/* Connector line */}
                    {index < mockApplication.timeline.length - 1 && (
                      <div
                        className={`absolute left-4 top-10 w-0.5 h-full ${
                          step.completed ? 'bg-primary-500' : 'bg-slate-200'
                        }`}
                      />
                    )}

                    <div className="flex gap-4">
                      {/* Step indicator */}
                      <div
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.current
                            ? 'bg-primary-500 ring-4 ring-primary-100'
                            : step.completed
                            ? 'bg-primary-500'
                            : 'bg-slate-200'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : step.current ? (
                          <Clock className="w-4 h-4 text-white" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-slate-400" />
                        )}
                      </div>

                      {/* Step content */}
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between">
                          <h3
                            className={`font-medium ${
                              step.current
                                ? 'text-primary-600'
                                : step.completed
                                ? 'text-slate-900'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.label}
                          </h3>
                          {step.date && (
                            <span className="text-sm text-slate-500">{step.date}</span>
                          )}
                        </div>

                        {step.description && (
                          <p className="text-sm text-slate-600 mt-1">{step.description}</p>
                        )}

                        {/* Action button (e.g., calendar details) */}
                        {step.action && step.current && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-4"
                          >
                            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
                              <div className="flex items-start gap-3">
                                <Calendar className="w-5 h-5 text-primary-500 mt-0.5" />
                                <div className="flex-1">
                                  <p className="font-medium text-primary-900">
                                    {step.action.details.date}
                                  </p>
                                  <p className="text-sm text-primary-700 mt-1">
                                    {step.action.details.location}
                                  </p>
                                  <p className="text-sm text-primary-600 mt-1">
                                    Avec : {step.action.details.with}
                                  </p>
                                  <Button size="sm" className="mt-3">
                                    Ajouter à mon calendrier
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact */}
            <Card>
              <h3 className="font-semibold text-slate-900 mb-4">Votre contact RH</h3>
              {mockApplication.contacts.map((contact) => (
                <div key={contact.email} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                    {contact.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{contact.name}</p>
                    <p className="text-sm text-slate-500">{contact.role}</p>
                    <div className="mt-3 space-y-2 text-sm">
                      <a
                        href={`mailto:${contact.email}`}
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        <Mail className="w-4 h-4" />
                        {contact.email}
                      </a>
                      <a
                        href={`tel:${contact.phone}`}
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        <Phone className="w-4 h-4" />
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </Card>

            {/* Help */}
            <Card className="bg-slate-50 border-slate-200">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-slate-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-slate-900">Une question ?</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    N'hésitez pas à contacter votre interlocuteur RH pour toute question sur le processus.
                  </p>
                </div>
              </div>
            </Card>

            {/* Tips */}
            <Card>
              <h3 className="font-semibold text-slate-900 mb-3">💡 Conseils</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• Préparez des questions sur l'équipe et les projets</li>
                <li>• Testez votre connexion avant l'entretien vidéo</li>
                <li>• Relisez la fiche de poste</li>
                <li>• Soyez vous-même !</li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
