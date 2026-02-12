import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Briefcase,
  MapPin,
  Gift,
  User,
  Mail,
  Phone,
  Linkedin,
  FileText,
  Upload,
  CheckCircle,
  ArrowRight,
  MessageSquare,
} from 'lucide-react'
import { Button, Card, Input, Badge } from '../../components/ui'

// Mock job data (would come from API)
const mockJob = {
  id: 'job-1',
  title: 'Développeur Full Stack Senior',
  department: 'IT / Tech',
  location: 'Paris',
  type: 'CDI',
  description: `Rejoignez notre équipe tech pour développer des solutions innovantes.

Vous travaillerez sur notre plateforme SaaS avec les dernières technologies (React, Node.js, TypeScript).

Vos missions :
• Développer de nouvelles fonctionnalités
• Participer aux code reviews
• Collaborer avec l'équipe produit
• Contribuer à l'architecture technique`,
  requirements: ['5+ ans d\'expérience', 'React/TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
  referralBonus: 2000,
}

const mockReferrer = {
  firstName: 'Marie',
  lastName: 'Dupont',
  jobTitle: 'Lead Developer',
  department: 'IT / Tech',
  message: 'Je pense que tu serais parfait pour ce poste ! L\'équipe est super et les projets sont passionnants. N\'hésite pas à postuler !',
}

export default function Apply() {
  const { referralId } = useParams()
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState<'info' | 'form' | 'success'>('info')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: searchParams.get('email') || '',
    phone: '',
    linkedIn: '',
    motivation: '',
    cvFile: null as File | null,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData((prev) => ({ ...prev, cvFile: e.target.files![0] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setStep('success')
    setIsSubmitting(false)
  }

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

      <main className="max-w-4xl mx-auto px-4 py-8">
        {step === 'info' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Referrer message */}
            <Card className="bg-gradient-to-br from-primary-500 to-energy-500 text-white border-0">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                  {mockReferrer.firstName[0]}{mockReferrer.lastName[0]}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-lg">
                    {mockReferrer.firstName} {mockReferrer.lastName} vous recommande !
                  </p>
                  <p className="text-white/80 text-sm">
                    {mockReferrer.jobTitle} · {mockReferrer.department}
                  </p>
                  <div className="mt-4 p-4 bg-white/10 rounded-xl">
                    <MessageSquare className="w-5 h-5 mb-2 opacity-80" />
                    <p className="text-white/90 italic">"{mockReferrer.message}"</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Job details */}
            <Card>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl font-display font-bold text-slate-900">
                    {mockJob.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-slate-500">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {mockJob.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {mockJob.location}
                    </span>
                    <Badge variant="primary">{mockJob.type}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-success-600 font-bold text-lg">
                    <Gift className="w-5 h-5" />
                    {mockJob.referralBonus}€
                  </div>
                  <p className="text-xs text-slate-500">Prime de cooptation</p>
                </div>
              </div>

              <div className="prose prose-slate max-w-none mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Description du poste</h3>
                <p className="whitespace-pre-line text-slate-600">{mockJob.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Profil recherché</h3>
                <div className="flex flex-wrap gap-2">
                  {mockJob.requirements.map((req) => (
                    <Badge key={req} variant="default" size="md">
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={() => setStep('form')}
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Je suis intéressé(e) !
              </Button>
            </Card>
          </motion.div>
        )}

        {step === 'form' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-display font-bold text-slate-900">
                  Postulez en 2 minutes
                </h2>
                <p className="text-slate-600 mt-1">
                  Complétez ce formulaire simplifié pour candidater
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Prénom *"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Jean"
                    leftIcon={<User className="w-5 h-5" />}
                    required
                  />
                  <Input
                    label="Nom *"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Martin"
                    required
                  />
                </div>

                <Input
                  label="Email *"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jean.martin@email.com"
                  leftIcon={<Mail className="w-5 h-5" />}
                  required
                />

                <Input
                  label="Téléphone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="06 12 34 56 78"
                  leftIcon={<Phone className="w-5 h-5" />}
                />

                <Input
                  label="Profil LinkedIn"
                  name="linkedIn"
                  value={formData.linkedIn}
                  onChange={handleChange}
                  placeholder="linkedin.com/in/jeanmartin"
                  leftIcon={<Linkedin className="w-5 h-5" />}
                />

                {/* CV Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    CV (PDF ou Word)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label
                      htmlFor="cv-upload"
                      className="flex items-center justify-center gap-3 w-full p-6 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-primary-400 hover:bg-primary-50/50 transition-colors"
                    >
                      {formData.cvFile ? (
                        <>
                          <FileText className="w-8 h-8 text-primary-500" />
                          <div className="text-left">
                            <p className="font-medium text-slate-900">{formData.cvFile.name}</p>
                            <p className="text-sm text-slate-500">Cliquez pour changer</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-slate-400" />
                          <div className="text-left">
                            <p className="font-medium text-slate-700">Déposez votre CV ici</p>
                            <p className="text-sm text-slate-500">ou cliquez pour parcourir</p>
                          </div>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Motivation */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Quelques mots sur votre motivation
                  </label>
                  <textarea
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    placeholder="Qu'est-ce qui vous attire dans ce poste ?"
                    rows={4}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setStep('info')}
                  >
                    Retour
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1"
                    isLoading={isSubmitting}
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Envoyer ma candidature
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-success-100 flex items-center justify-center"
              >
                <CheckCircle className="w-10 h-10 text-success-500" />
              </motion.div>

              <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
                Candidature envoyée ! 🎉
              </h2>
              <p className="text-slate-600 max-w-md mx-auto mb-8">
                Merci pour votre candidature. L'équipe RH va l'examiner et reviendra vers vous rapidement.
              </p>

              <div className="bg-slate-50 rounded-xl p-6 max-w-md mx-auto text-left">
                <h3 className="font-semibold text-slate-900 mb-4">Prochaines étapes</h3>
                <div className="space-y-3">
                  {[
                    { step: 1, label: 'Examen de votre candidature', status: 'current' },
                    { step: 2, label: 'Entretien téléphonique', status: 'pending' },
                    { step: 3, label: 'Entretiens techniques', status: 'pending' },
                    { step: 4, label: 'Proposition', status: 'pending' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          item.status === 'current'
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {item.step}
                      </div>
                      <span
                        className={
                          item.status === 'current' ? 'text-slate-900 font-medium' : 'text-slate-500'
                        }
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-500 mt-8">
                Un email de confirmation a été envoyé à {formData.email}
              </p>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  )
}
