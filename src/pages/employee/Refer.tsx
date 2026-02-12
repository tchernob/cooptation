import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Mail,
  Phone,
  Linkedin,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Check,
  Gift,
  Sparkles,
  Star,
} from 'lucide-react'
import { Button, Card, Input, StepProgress, Badge, PointsBadge } from '../../components/ui'
import { useUiStore } from '../../stores/uiStore'

// Mock job data
const jobs = [
  { id: '1', title: 'Développeur Full Stack Senior', department: 'IT / Tech', location: 'Paris', referralBonus: 2000 },
  { id: '2', title: 'Product Designer', department: 'Design', location: 'Lyon', referralBonus: 1500 },
  { id: '3', title: 'Data Engineer', department: 'Data', location: 'Paris', referralBonus: 1800 },
]

const relationships = [
  { id: 'colleague', label: 'Ancien collègue', icon: '👔' },
  { id: 'friend', label: 'Ami(e)', icon: '👋' },
  { id: 'school', label: 'Camarade de promo', icon: '🎓' },
  { id: 'family', label: 'Famille', icon: '👨‍👩‍👧' },
  { id: 'other', label: 'Autre', icon: '✨' },
]

export default function Refer() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { triggerConfetti, showToast } = useUiStore()

  const [step, setStep] = useState(0)
  const [selectedJobId, setSelectedJobId] = useState(jobId || '')
  const [formData, setFormData] = useState({
    candidateName: '',
    candidateEmail: '',
    candidatePhone: '',
    candidateLinkedIn: '',
    recommendation: '',
    relationship: '',
    confidenceLevel: 4,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const selectedJob = jobs.find((j) => j.id === selectedJobId)
  const totalSteps = 3

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleNext = () => {
    if (step < totalSteps - 1) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    triggerConfetti()
    showToast({
      type: 'success',
      message: 'Cooptation envoyée avec succès ! +50 points',
    })

    setTimeout(() => {
      navigate('/my-referrals')
    }, 1500)
  }

  const canProceed = () => {
    if (step === 0) return !!selectedJobId
    if (step === 1) return formData.candidateName && formData.candidateEmail
    if (step === 2) return formData.recommendation && formData.relationship
    return false
  }

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction < 0 ? 200 : -200, opacity: 0 }),
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900">
          Coopter un talent
        </h1>
        <p className="text-slate-600 mt-1">
          Recommandez quelqu'un que vous connaissez
        </p>
      </div>

      {/* Progress */}
      <StepProgress
        currentStep={step}
        totalSteps={totalSteps}
        labels={['Choisir l\'offre', 'Infos candidat', 'Votre recommandation']}
      />

      {/* Form */}
      <Card variant="elevated" padding="lg">
        <AnimatePresence mode="wait" custom={step}>
          {/* Step 0: Select job */}
          {step === 0 && (
            <motion.div
              key="step-0"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Pour quel poste souhaitez-vous coopter ?
              </h2>

              <div className="space-y-3">
                {jobs.map((job) => (
                  <button
                    key={job.id}
                    onClick={() => setSelectedJobId(job.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedJobId === job.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">{job.title}</h3>
                        <p className="text-sm text-slate-500">
                          {job.department} · {job.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="success" size="sm">
                          <Gift className="w-3 h-3 mr-1" />
                          {job.referralBonus}€
                        </Badge>
                        {selectedJobId === job.id && (
                          <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 1: Candidate info */}
          {step === 1 && (
            <motion.div
              key="step-1"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Qui souhaitez-vous recommander ?
              </h2>

              <div className="space-y-4">
                <Input
                  label="Nom complet *"
                  name="candidateName"
                  value={formData.candidateName}
                  onChange={handleChange}
                  placeholder="Marie Dupont"
                  leftIcon={<User className="w-5 h-5" />}
                />

                <Input
                  label="Email *"
                  type="email"
                  name="candidateEmail"
                  value={formData.candidateEmail}
                  onChange={handleChange}
                  placeholder="marie.dupont@email.com"
                  leftIcon={<Mail className="w-5 h-5" />}
                />

                <Input
                  label="Téléphone"
                  type="tel"
                  name="candidatePhone"
                  value={formData.candidatePhone}
                  onChange={handleChange}
                  placeholder="06 12 34 56 78"
                  leftIcon={<Phone className="w-5 h-5" />}
                  hint="Optionnel mais recommandé"
                />

                <Input
                  label="Profil LinkedIn"
                  name="candidateLinkedIn"
                  value={formData.candidateLinkedIn}
                  onChange={handleChange}
                  placeholder="linkedin.com/in/mariedupont"
                  leftIcon={<Linkedin className="w-5 h-5" />}
                  hint="Optionnel"
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Recommendation */}
          {step === 2 && (
            <motion.div
              key="step-2"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Pourquoi recommandez-vous cette personne ?
              </h2>

              <div className="space-y-6">
                {/* Relationship */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Comment connaissez-vous cette personne ? *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {relationships.map((rel) => (
                      <button
                        key={rel.id}
                        onClick={() => setFormData((prev) => ({ ...prev, relationship: rel.id }))}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                          formData.relationship === rel.id
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <span>{rel.icon}</span>
                        <span>{rel.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recommendation text */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Votre recommandation *
                  </label>
                  <div className="relative">
                    <textarea
                      name="recommendation"
                      value={formData.recommendation}
                      onChange={handleChange}
                      placeholder="Décrivez pourquoi cette personne serait un excellent choix pour ce poste. Mentionnez ses compétences, son expérience, ses qualités..."
                      rows={4}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                    />
                    <MessageSquare className="absolute right-3 top-3 w-5 h-5 text-slate-300" />
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    Cette recommandation sera visible par l'équipe RH
                  </p>
                </div>

                {/* Confidence level */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Niveau de confiance
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        onClick={() => setFormData((prev) => ({ ...prev, confidenceLevel: level }))}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            level <= formData.confidenceLevel
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-sm text-slate-500 ml-2">
                      {formData.confidenceLevel === 5 && 'Très confiant'}
                      {formData.confidenceLevel === 4 && 'Confiant'}
                      {formData.confidenceLevel === 3 && 'Moyennement confiant'}
                      {formData.confidenceLevel === 2 && 'Peu confiant'}
                      {formData.confidenceLevel === 1 && 'Pas très sûr'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
            leftIcon={<ArrowLeft className="w-5 h-5" />}
          >
            Retour
          </Button>

          {step < totalSteps - 1 ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Continuer
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
              isLoading={isSubmitting}
              rightIcon={<Sparkles className="w-5 h-5" />}
            >
              Envoyer la cooptation
            </Button>
          )}
        </div>
      </Card>

      {/* Summary card (visible on last step) */}
      {step === 2 && selectedJob && formData.candidateName && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-primary-50 to-energy-50 border-primary-200">
            <h3 className="font-semibold text-slate-900 mb-3">Récapitulatif</h3>
            <div className="space-y-2 text-sm">
              <p><span className="text-slate-500">Poste :</span> {selectedJob.title}</p>
              <p><span className="text-slate-500">Candidat :</span> {formData.candidateName}</p>
              <p><span className="text-slate-500">Prime si embauche :</span> <span className="font-semibold text-success-600">{selectedJob.referralBonus}€</span></p>
            </div>
            <div className="mt-4 pt-4 border-t border-primary-200">
              <p className="text-sm text-slate-600">
                ✨ Vous gagnerez <PointsBadge points={50} showPlus size="sm" /> pour cette cooptation
              </p>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
