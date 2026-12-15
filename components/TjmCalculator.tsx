'use client'

import { useState } from 'react'

function num(v: string, fallback = 0): number {
  const n = parseFloat(v.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : fallback
}

const eur = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

export default function TjmCalculator() {
  const [net, setNet] = useState('36000')
  const [taux, setTaux] = useState('22')
  const [charges, setCharges] = useState('3000')
  const [conges, setConges] = useState('5')
  const [autres, setAutres] = useState('5')
  const [nonFact, setNonFact] = useState('20')

  const netV = num(net)
  const tauxV = Math.min(num(taux), 80)
  const chargesV = num(charges)
  const congesV = num(conges)
  const autresV = num(autres)
  const nonFactV = Math.min(num(nonFact), 90)

  // 52 semaines de 5 jours, 11 jours fériés en moyenne, congés et jours d'absence saisis
  const joursOuvres = 52 * 5 - 11 - congesV * 5 - autresV * 5
  const joursFacturables = Math.max(Math.round(joursOuvres * (1 - nonFactV / 100)), 1)
  // Chiffre d'affaires nécessaire pour obtenir le revenu net après cotisations proportionnelles, plus les charges
  const caNecessaire = (netV + chargesV) / (1 - tauxV / 100)
  const tjm = caNecessaire / joursFacturables
  const tauxHoraire = tjm / 7

  const field = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500'
  const label = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()} aria-label="Paramètres du calcul">
        <div>
          <label className={label} htmlFor="net">Revenu net annuel souhaité (en euros)</label>
          <input id="net" inputMode="decimal" className={field} value={net} onChange={(e) => setNet(e.target.value)} />
        </div>
        <div>
          <label className={label} htmlFor="taux">Taux de cotisations et d&apos;impôt prélevé sur le chiffre d&apos;affaires (en %)</label>
          <input id="taux" inputMode="decimal" className={field} value={taux} onChange={(e) => setTaux(e.target.value)} />
          <p className="text-xs text-gray-500 mt-1">
            Valeur modifiable. Le taux applicable à ton activité figure sur{' '}
            <a className="underline" href="https://www.autoentrepreneur.urssaf.fr" rel="noopener noreferrer" target="_blank">autoentrepreneur.urssaf.fr</a>.
          </p>
        </div>
        <div>
          <label className={label} htmlFor="charges">Charges annuelles à couvrir (logiciels, assurance, matériel, comptable, en euros)</label>
          <input id="charges" inputMode="decimal" className={field} value={charges} onChange={(e) => setCharges(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label} htmlFor="conges">Semaines de congés</label>
            <input id="conges" inputMode="decimal" className={field} value={conges} onChange={(e) => setConges(e.target.value)} />
          </div>
          <div>
            <label className={label} htmlFor="autres">Semaines de maladie ou formation</label>
            <input id="autres" inputMode="decimal" className={field} value={autres} onChange={(e) => setAutres(e.target.value)} />
          </div>
        </div>
        <div>
          <label className={label} htmlFor="nonfact">Part du temps non facturable (prospection, devis, gestion, en %)</label>
          <input id="nonfact" inputMode="decimal" className={field} value={nonFact} onChange={(e) => setNonFact(e.target.value)} />
        </div>
      </form>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 self-start" aria-live="polite">
        <p className="text-sm font-semibold text-blue-800 uppercase tracking-wide mb-1">Résultat</p>
        <p className="text-4xl font-bold text-gray-900">{eur(tjm)} <span className="text-lg font-medium text-gray-600">par jour</span></p>
        <p className="text-gray-700 mt-1">soit environ {eur(tauxHoraire)} par heure sur une journée de 7 heures.</p>
        <dl className="mt-5 space-y-2 text-sm text-gray-700">
          <div className="flex justify-between"><dt>Jours facturables par an</dt><dd className="font-semibold">{joursFacturables}</dd></div>
          <div className="flex justify-between"><dt>Chiffre d&apos;affaires annuel nécessaire</dt><dd className="font-semibold">{eur(caNecessaire)}</dd></div>
          <div className="flex justify-between"><dt>Chiffre d&apos;affaires mensuel moyen</dt><dd className="font-semibold">{eur(caNecessaire / 12)}</dd></div>
        </dl>
        <p className="text-xs text-gray-500 mt-4">
          Calcul : jours ouvrés = 52 semaines x 5 jours, moins 11 jours fériés, moins les semaines d&apos;absence saisies, puis moins la part non facturable. TJM = (revenu net + charges) / (1 - taux) / jours facturables. Le résultat ne tient pas compte de l&apos;impôt sur le revenu au barème ni des plafonds de chiffre d&apos;affaires de la micro-entreprise.
        </p>
      </div>
    </div>
  )
}
