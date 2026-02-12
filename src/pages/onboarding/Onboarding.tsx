import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Gift,
  TrendingUp,
  Users,
  ArrowRight,
  ArrowLeft,
  Check,
  Rocket
} from 'lucide-react'
import { Button, Card, StepProgress, PointsBadge } from '../../components/ui'
import { useAuthStore } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'

const expertiseOptions = [
  { id: 'dev', label: 'Développement', icon: '💻' },
  { id: 'design', label: 'Design / UX', icon: '🎨' },
  { id: 'data', label: 'Data / IA', icon: '📊' },
  { id: 'product', label: 'Produit', icon: '🚀' },
  { id: 'marketing', label: 'Marketing', icon: '📢' },
  { id: 'sales', label: 'Commercial', icon: '🤝' },
  { id: 'hr', label: 'RH / Recrutement', icon: '👥' },
  { id: 'finance', label: 'Finance', icon: '💰' },
  { id: 'ops', label: 'Opérations', icon: '⚙️' },
  { id: 'legal', label: 'Juridique', icon: '⚖️' },
  { id: 'support', label: 'Support Client', icon: '🎧' },
  { id: 'other', label: 'Autre', icon: '✨' },
]

const benefits = [
  { icon: Gift, title: 'Primes attractives', desc: 'Jusqu\'à 2000€ par embauche réussie' },
  { icon: TrendingUp, title: 'Évolution visible', desc: 'Gagnez des points et montez en niveau' },
  { icon: Users, title: 'Impact réel', desc: 'Construisez l\'équipe de demain' },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { user, completeOnboarding } = useAuthStore()
  const { triggerConfetti } = useUiStore()
  const [step, setStep] = useState(0)
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([])
  const [hasReferralInMind, setHasReferralInMind] = useState<boolean | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = 3

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handleComplete = async () => {
    setIsSubmitting(true)
    try {
      await completeOnboarding(selectedExpertise)
      triggerConfetti()

      // Small delay for confetti effect
      setTimeout(() => {
        if (hasReferralInMind) {
          navigate('/refer')
        } else {
          navigate('/dashboard')
        }
      }, 1000)
    } catch (error) {
      console.error('Onboarding error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleExpertise = (id: string) => {
    setSelectedExpertise((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    )
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-energy-50/20 flex flex-col">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-20 w-64 h-64 bg-primary-200/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-20 w-72 h-72 bg-energy-200/40 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="p-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-slate-900">Coopt</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">Bienvenue, {user?.firstName} !</span>
          <PointsBadge points={50} showPlus size="sm" />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="mb-8">
            <StepProgress
              currentStep={step}
              totalSteps={totalSteps}
              labels={['Bienvenue', 'Votre expertise', 'C\'est parti !']}
            />
          </div>

          {/* Steps content */}
          <Card variant="elevated" className="shadow-2xl overflow-hidden" padding="lg">
            <AnimatePresence mode="wait" custom={step}>
              {step === 0 && (
                <motion.div
                  key="step-0"
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-energy-500 flex items-center justify-center shadow-lg shadow-primary-500/30"
                  >
                    <Rocket className="w-10 h-10 text-white" />
                  </motion.div>

                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                    Bienvenue {user?.firstName} ! 🎉
                  </h2>
                  <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Vous êtes sur le point de rejoindre notre programme de cooptation.
                    Recommandez des talents et soyez récompensé !
                  </p>

                  {/* Benefits */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {benefits.map((benefit, index) => (
                      <motion.div
                        key={benefit.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-100"
                      >
                        <benefit.icon className="w-8 h-8 text-primary-500 mb-2 mx-auto" />
                        <h3 className="font-semibold text-slate-900 text-sm">{benefit.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">{benefit.desc}</p>
                      </motion.div>
                    ))}
                  </div>

                  <Button onClick={handleNext} size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    C'est parti !
                  </Button>
                </motion.div>
              )}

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
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                      Quels métiers connaissez-vous ?
                    </h2>
                    <p className="text-slate-600">
                      Sélectionnez les domaines où vous avez des contacts.
                      Cela nous aide à vous suggérer les bonnes offres.
                    </p>
                  </div>

                  {/* Expertise tags */}
                  <div className="flex flex-wrap gap-3 justify-center mb-8">
                    {expertiseOptions.map((option) => {
                      const isSelected = selectedExpertise.includes(option.id)
                      return (
                        <motion.button
                          key={option.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleExpertise(option.id)}
                          className={`
                            flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all
                            ${isSelected
                              ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }
                          `}
                        >
                          <span>{option.icon}</span>
                          <span>{option.label}</span>
                          {isSelected && <Check className="w-4 h-4" />}
                        </motion.button>
                      )
                    })}
                  </div>

                  <div className="flex items-center justify-between">
                    <Button variant="ghost" onClick={handleBack} leftIcon={<ArrowLeft className="w-5 h-5" />}>
                      Retour
                    </Button>
                    <Button
                      onClick={handleNext}
                      disabled={selectedExpertise.length === 0}
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      Continuer
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-success-400 to-success-500 flex items-center justify-center shadow-lg shadow-success-500/30"
                  >
                    <Check className="w-10 h-10 text-white" />
                  </motion.div>

                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                    Parfait, vous êtes prêt ! 🚀
                  </h2>
                  <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Avez-vous déjà quelqu'un en tête à recommander ?
                    Nous pouvons vous guider vers votre première cooptation.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setHasReferralInMind(true)}
                      className={`
                        flex-1 max-w-xs p-6 rounded-2xl border-2 transition-all
                        ${hasReferralInMind === true
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-slate-200 hover:border-slate-300'
                        }
                      `}
                    >
                      <div className="text-3xl mb-2">🙋</div>
                      <h3 className="font-semibold text-slate-900">Oui, j'ai quelqu'un !</h3>
                      <p className="text-sm text-slate-500 mt-1">Je coopte maintenant</p>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setHasReferralInMind(false)}
                      className={`
                        flex-1 max-w-xs p-6 rounded-2xl border-2 transition-all
                        ${hasReferralInMind === false
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-slate-200 hover:border-slate-300'
                        }
                      `}
                    >
                      <div className="text-3xl mb-2">🔍</div>
                      <h3 className="font-semibold text-slate-900">Pas encore</h3>
                      <p className="text-sm text-slate-500 mt-1">Je découvre les offres d'abord</p>
                    </motion.button>
                  </div>

                  {/* Tips */}
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-left max-w-md mx-auto">
                    <p className="text-sm text-amber-800">
                      💡 <strong>Astuce :</strong> Pensez à vos anciens collègues,
                      camarades de promo, ou contacts LinkedIn !
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button variant="ghost" onClick={handleBack} leftIcon={<ArrowLeft className="w-5 h-5" />}>
                      Retour
                    </Button>
                    <Button
                      onClick={handleComplete}
                      disabled={hasReferralInMind === null}
                      isLoading={isSubmitting}
                      rightIcon={<Sparkles className="w-5 h-5" />}
                    >
                      Terminer l'inscription
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          {/* Points earned indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-6"
          >
            <p className="text-sm text-slate-500">
              ✨ Complétez votre profil pour gagner <PointsBadge points={50} showPlus size="sm" />
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
