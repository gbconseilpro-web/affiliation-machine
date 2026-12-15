'use client'

import { useState } from 'react'

type Ligne = { designation: string; quantite: string; prix: string; tva: string }

function n(v: string): number {
  const x = parseFloat(v.replace(',', '.'))
  return Number.isFinite(x) ? x : 0
}
const eur = (x: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(x)

export default function InvoiceGenerator() {
  const [vendeur, setVendeur] = useState('Nom Prénom\nAdresse\nSIREN : 000 000 000')
  const [client, setClient] = useState('Nom du client\nAdresse')
  const [numero, setNumero] = useState('2026-001')
  const [date, setDate] = useState('2026-12-15')
  const [prestation, setPrestation] = useState('2026-12-15')
  const [echeance, setEcheance] = useState('30 jours à réception de la facture')
  const [franchise, setFranchise] = useState(true)
  const [lignes, setLignes] = useState<Ligne[]>([
    { designation: 'Prestation de service', quantite: '1', prix: '500', tva: '20' },
  ])

  const maj = (i: number, k: keyof Ligne, v: string) =>
    setLignes(lignes.map((l, j) => (j === i ? { ...l, [k]: v } : l)))

  const totalHt = lignes.reduce((s, l) => s + n(l.quantite) * n(l.prix), 0)
  const totalTva = franchise ? 0 : lignes.reduce((s, l) => s + n(l.quantite) * n(l.prix) * (n(l.tva) / 100), 0)

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 text-sm'
  const lab = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div>
      <div className="print:hidden grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className={lab} htmlFor="vendeur">Émetteur (nom, adresse, SIREN)</label>
          <textarea id="vendeur" rows={4} className={input} value={vendeur} onChange={(e) => setVendeur(e.target.value)} />
        </div>
        <div>
          <label className={lab} htmlFor="client">Client (nom, adresse)</label>
          <textarea id="client" rows={4} className={input} value={client} onChange={(e) => setClient(e.target.value)} />
        </div>
        <div>
          <label className={lab} htmlFor="numero">Numéro de facture</label>
          <input id="numero" className={input} value={numero} onChange={(e) => setNumero(e.target.value)} />
        </div>
        <div>
          <label className={lab} htmlFor="date">Date d&apos;émission</label>
          <input id="date" type="date" className={input} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className={lab} htmlFor="prestation">Date de la prestation ou de la livraison</label>
          <input id="prestation" type="date" className={input} value={prestation} onChange={(e) => setPrestation(e.target.value)} />
        </div>
        <div>
          <label className={lab} htmlFor="echeance">Conditions de paiement</label>
          <input id="echeance" className={input} value={echeance} onChange={(e) => setEcheance(e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={franchise} onChange={(e) => setFranchise(e.target.checked)} />
            Franchise en base de TVA (micro-entrepreneur non assujetti)
          </label>
        </div>
        <div className="md:col-span-2">
          <p className={lab}>Lignes</p>
          {lignes.map((l, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 mb-2">
              <input aria-label="Désignation" className={`${input} col-span-5`} value={l.designation} onChange={(e) => maj(i, 'designation', e.target.value)} />
              <input aria-label="Quantité" className={`${input} col-span-2`} value={l.quantite} onChange={(e) => maj(i, 'quantite', e.target.value)} />
              <input aria-label="Prix unitaire HT" className={`${input} col-span-2`} value={l.prix} onChange={(e) => maj(i, 'prix', e.target.value)} />
              <input aria-label="Taux de TVA en pourcentage" className={`${input} col-span-2`} value={l.tva} onChange={(e) => maj(i, 'tva', e.target.value)} disabled={franchise} />
              <button type="button" className="col-span-1 text-sm text-gray-500 hover:text-red-600" onClick={() => setLignes(lignes.filter((_, j) => j !== i))} aria-label="Supprimer la ligne">x</button>
            </div>
          ))}
          <p className="text-xs text-gray-500 mb-2">Colonnes : désignation, quantité, prix unitaire hors taxes, taux de TVA en %.</p>
          <button type="button" className="text-sm text-blue-600 hover:underline" onClick={() => setLignes([...lignes, { designation: '', quantite: '1', prix: '0', tva: '20' }])}>Ajouter une ligne</button>
        </div>
        <div className="md:col-span-2">
          <button type="button" onClick={() => window.print()} className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700">
            Imprimer ou enregistrer en PDF
          </button>
        </div>
      </div>

      <div className="border border-gray-300 rounded-xl p-6 bg-white print:border-0 print:p-0">
        <div className="flex justify-between gap-6">
          <p className="whitespace-pre-line text-sm text-gray-900">{vendeur}</p>
          <p className="whitespace-pre-line text-sm text-gray-900 text-right">{client}</p>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mt-6">Facture n° {numero}</h2>
        <p className="text-sm text-gray-700">Date d&apos;émission : {date ? new Date(date).toLocaleDateString('fr-FR') : ''}</p>
        <p className="text-sm text-gray-700">Date de la prestation ou de la livraison : {prestation ? new Date(prestation).toLocaleDateString('fr-FR') : ''}</p>
        <table className="w-full text-sm mt-4">
          <thead>
            <tr className="border-b border-gray-300 text-left">
              <th className="py-2">Désignation</th><th className="text-right">Qté</th><th className="text-right">PU HT</th>{!franchise && <th className="text-right">TVA</th>}<th className="text-right">Total HT</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l, i) => (
              <tr key={i} className="border-b border-gray-100">
                <td className="py-2">{l.designation}</td>
                <td className="text-right">{l.quantite}</td>
                <td className="text-right">{eur(n(l.prix))}</td>
                {!franchise && <td className="text-right">{n(l.tva)} %</td>}
                <td className="text-right">{eur(n(l.quantite) * n(l.prix))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-sm text-right mt-3 space-y-1">
          <p>Total HT : {eur(totalHt)}</p>
          {!franchise && <p>TVA : {eur(totalTva)}</p>}
          <p className="font-bold text-base">Total à payer : {eur(totalHt + totalTva)}</p>
        </div>
        {franchise && <p className="text-xs text-gray-700 mt-4">TVA non applicable, article 293 B du CGI.</p>}
        <p className="text-xs text-gray-700 mt-2">Conditions de paiement : {echeance}. En cas de retard de paiement, des pénalités sont exigibles au taux fixé dans les conditions de vente, ainsi qu&apos;une indemnité forfaitaire de 40 euros pour frais de recouvrement. Pas d&apos;escompte pour paiement anticipé.</p>
      </div>
    </div>
  )
}
