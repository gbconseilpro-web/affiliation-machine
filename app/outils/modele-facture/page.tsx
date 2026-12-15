import type { Metadata } from 'next'
import Link from 'next/link'
import InvoiceGenerator from '@/components/InvoiceGenerator'
import { buildMetadata, buildFaqJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = buildMetadata({
  title: 'Modèle de facture gratuit à remplir et imprimer en PDF',
  description: 'Modèle de facture gratuit pour freelance et auto-entrepreneur : mentions obligatoires, franchise en base de TVA, calcul des totaux, export PDF. Sans inscription.',
  path: '/outils/modele-facture',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
})

const faqs = [
  {
    question: 'Quelles mentions doivent figurer sur une facture ?',
    answer: 'Le numéro unique, la date d\'émission, l\'identité de l\'émetteur (nom, adresse, SIREN) et du client, la désignation, la quantité et le prix unitaire hors taxes de chaque ligne, le taux de TVA applicable ou la mention de franchise, la date de la prestation ou de la livraison, les conditions de paiement, le taux des pénalités de retard et l\'indemnité forfaitaire de 40 euros. La liste à jour est détaillée dans l\'article sur les mentions obligatoires.',
  },
  {
    question: 'Quelle mention mettre quand on est en franchise en base de TVA ?',
    answer: 'La mention « TVA non applicable, article 293 B du CGI » figure sur la facture, et le total à payer est égal au total hors taxes. Le modèle l\'ajoute quand la case de franchise est cochée.',
  },
  {
    question: 'Ce modèle remplace-t-il un logiciel de facturation ?',
    answer: 'Non. Il produit un document imprimable, mais il ne conserve pas les factures, ne vérifie pas la continuité de la numérotation et n\'émet pas de facture électronique. Un logiciel de facturation couvre ces trois points.',
  },
  {
    question: 'Mes données sont-elles enregistrées ?',
    answer: 'Non. Le formulaire s\'exécute dans le navigateur, aucune donnée n\'est envoyée au site et rien n\'est conservé après la fermeture de la page.',
  },
]

export default function ModeleFacturePage() {
  const faqJsonLd = buildFaqJsonLd(faqs)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '' },
    { name: 'Outils', path: '/outils' },
    { name: 'Modèle de facture', path: '/outils/modele-facture' },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-500 mb-6 print:hidden" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:underline">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/outils" className="hover:underline">Outils</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">Modèle de facture</span>
        </nav>

        <div className="print:hidden">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Modèle de facture gratuit</h1>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
            <p className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-2">En bref</p>
            <p className="text-gray-800">
              Une facture comporte 11 informations de base : numéro, date, émetteur, client, désignation, quantité, prix unitaire hors taxes, taux de TVA ou mention de franchise, date de prestation, conditions de paiement et pénalités de retard. Le formulaire ci-dessous les reprend, calcule les totaux et s&apos;imprime en PDF depuis le navigateur.
            </p>
          </div>
        </div>

        <InvoiceGenerator />

        <section className="mt-12 print:hidden">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Avant d&apos;envoyer la facture</h2>
          <p className="text-gray-700 mb-3">
            Les mentions complètes, y compris celles ajoutées pour la facturation électronique, sont dans l&apos;article{' '}
            <Link href="/blog/mentions-obligatoires-facture-france" className="text-blue-600 hover:underline">mentions obligatoires sur une facture</Link>.
            Pour une facture versée avant la prestation, voir{' '}
            <Link href="/blog/facture-acompte-auto-entrepreneur" className="text-blue-600 hover:underline">la facture d&apos;acompte</Link>.
            Pour fixer le montant des lignes, le{' '}
            <Link href="/outils/calculateur-tjm" className="text-blue-600 hover:underline">calculateur de TJM</Link> donne le tarif journalier minimum.
          </p>
          <p className="text-gray-700">
            Au-delà de quelques factures par mois, un <Link href="/comparatif" className="text-blue-600 hover:underline">logiciel de facturation</Link> évite les erreurs de numérotation et prépare l&apos;obligation de facturation électronique.
          </p>
        </section>

        <section className="mt-12 print:hidden">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-semibold text-gray-900">{f.question}</h3>
                <p className="text-gray-700 mt-1">{f.answer}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-8">Modèle mis en ligne le 15 décembre 2026. Il ne constitue pas un conseil juridique.</p>
        </section>
      </main>
    </>
  )
}
