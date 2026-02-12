import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Gift,
  CheckCircle,
  Clock,
  Euro,
  Calendar,
  User,
  Briefcase,
  Filter,
  Download,
  AlertCircle,
} from 'lucide-react'
import { Card, CardTitle, Badge, Button } from '../../components/ui'

// Mock rewards data
const stats = {
  totalPaid: 34500,
  pending: 8500,
  thisMonth: 4500,
  avgBonus: 1650,
}

const pendingRewards = [
  {
    id: '1',
    referrerName: 'Marie Dupont',
    candidateName: 'Jean Martin',
    job: 'Développeur Full Stack Senior',
    amount: 2000,
    hiredDate: '2024-01-15',
    status: 'pending_validation',
  },
  {
    id: '2',
    referrerName: 'Thomas Roux',
    candidateName: 'Emma Petit',
    job: 'Commercial B2B',
    amount: 1500,
    hiredDate: '2024-01-10',
    status: 'pending_payment',
  },
  {
    id: '3',
    referrerName: 'Pierre Bernard',
    candidateName: 'Lucas Bernard',
    job: 'Data Engineer',
    amount: 1800,
    hiredDate: '2024-01-18',
    status: 'pending_validation',
  },
]

const paidRewards = [
  {
    id: '1',
    referrerName: 'Julie Martin',
    candidateName: 'Sophie Durand',
    job: 'Product Designer',
    amount: 1500,
    hiredDate: '2023-12-20',
    paidDate: '2024-01-05',
  },
  {
    id: '2',
    referrerName: 'Marie Dupont',
    candidateName: 'Antoine Moreau',
    job: 'DevOps Engineer',
    amount: 1800,
    hiredDate: '2023-12-15',
    paidDate: '2024-01-02',
  },
  {
    id: '3',
    referrerName: 'Thomas Roux',
    candidateName: 'Camille Petit',
    job: 'Commercial B2B',
    amount: 1500,
    hiredDate: '2023-12-10',
    paidDate: '2023-12-28',
  },
]

const statusConfig = {
  pending_validation: { label: 'À valider', variant: 'warning' as const, icon: AlertCircle },
  pending_payment: { label: 'À payer', variant: 'info' as const, icon: Clock },
  paid: { label: 'Payée', variant: 'success' as const, icon: CheckCircle },
}

export default function AdminRewards() {
  const [selectedTab, setSelectedTab] = useState<'pending' | 'paid'>('pending')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Gestion des récompenses
          </h1>
          <p className="text-slate-600 mt-1">
            Validez et suivez les primes de cooptation
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export comptable
          </Button>
          <Button>
            <Euro className="w-4 h-4 mr-2" />
            Valider les paiements
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total versé', value: `${(stats.totalPaid / 1000).toFixed(1)}k€`, icon: Euro, color: 'green' },
          { label: 'En attente', value: `${(stats.pending / 1000).toFixed(1)}k€`, icon: Clock, color: 'amber' },
          { label: 'Ce mois', value: `${(stats.thisMonth / 1000).toFixed(1)}k€`, icon: Calendar, color: 'indigo' },
          { label: 'Prime moyenne', value: `${stats.avgBonus}€`, icon: Gift, color: 'purple' },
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
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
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

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setSelectedTab('pending')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
            selectedTab === 'pending'
              ? 'border-indigo-500 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Clock className="w-4 h-4" />
          En attente ({pendingRewards.length})
        </button>
        <button
          onClick={() => setSelectedTab('paid')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
            selectedTab === 'paid'
              ? 'border-indigo-500 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          Historique
        </button>
      </div>

      {/* Pending rewards */}
      {selectedTab === 'pending' && (
        <div className="space-y-4">
          {pendingRewards.map((reward, index) => {
            const status = statusConfig[reward.status as keyof typeof statusConfig]

            return (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card padding="none" className="overflow-hidden">
                  <div className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Reward icon */}
                      <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                        <Gift className="w-6 h-6 text-amber-600" />
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-slate-900">
                            Prime pour {reward.referrerName}
                          </h3>
                          <Badge variant={status.variant} size="sm">
                            <status.icon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {reward.candidateName} embauché
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3" />
                            {reward.job}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(reward.hiredDate).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{reward.amount}€</p>
                        <p className="text-xs text-slate-500">Prime de cooptation</p>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {reward.status === 'pending_validation' && (
                          <Button size="sm">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Valider
                          </Button>
                        )}
                        {reward.status === 'pending_payment' && (
                          <Button size="sm" variant="secondary">
                            <Euro className="w-4 h-4 mr-1" />
                            Marquer payée
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}

          {pendingRewards.length === 0 && (
            <Card className="text-center py-12">
              <CheckCircle className="w-12 h-12 mx-auto text-green-300 mb-4" />
              <p className="text-slate-600">Toutes les primes ont été traitées</p>
            </Card>
          )}
        </div>
      )}

      {/* Paid rewards history */}
      {selectedTab === 'paid' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Historique des paiements</CardTitle>
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtrer
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="pb-3 pr-4">Cooptant</th>
                  <th className="pb-3 pr-4">Candidat embauché</th>
                  <th className="pb-3 pr-4">Poste</th>
                  <th className="pb-3 pr-4">Date embauche</th>
                  <th className="pb-3 pr-4">Date paiement</th>
                  <th className="pb-3 text-right">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paidRewards.map((reward, index) => (
                  <motion.tr
                    key={reward.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-slate-50"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold text-xs">
                          {reward.referrerName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium text-slate-900">{reward.referrerName}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-slate-600">{reward.candidateName}</td>
                    <td className="py-4 pr-4 text-slate-600">{reward.job}</td>
                    <td className="py-4 pr-4 text-slate-500">
                      {new Date(reward.hiredDate).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-4 pr-4 text-slate-500">
                      {new Date(reward.paidDate).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-4 text-right">
                      <span className="font-bold text-green-600">{reward.amount}€</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
