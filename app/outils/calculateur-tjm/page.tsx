import type { Metadata } from 'next'
import Link from 'next/link'
import TjmCalculator from '@/components/TjmCalculator'
import { buildMetadata, buildFaqJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = buildMetadata({
  title: 'Calculateur de TJM freelance : tarif journalier à facturer',
  description: 'Calcule ton taux journalier à partir du revenu net voulu, des cotisations, des charges et des jours réellement facturables. Gratuit, sans inscription.',
  path: '/outils/calculateur-tjm',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
})

const faqs = [
  {
    question: 'Comment calculer son TJM de freelance ?',
    answer: 'TJM = (revenu net annuel souhaité + charges annuelles) / (1 - taux de cotisations) / nombre de jours facturables. Le nombre de jours facturables part de 260 jours ouvrés, retire 11 jours fériés, les congés, les absences et la part de temps consacrée à la prospection et à la gestion.',
  },
  {
    question: 'Combien de jours un freelance facture-t-il par an ?',
    answer: 'Le nombre dépend des congés et du temps non facturable. Avec 5 semaines de congés, 5 semaines d\'absence ou de formation et 20 % de temps non facturable, le calculateur donne 159 jours facturables. Réduire le temps non facturable à 10 % donne 179 jours.',
  },
  {
    question: 'Quel taux de cotisations utiliser pour un micro-entrepreneur ?',
    answer: 'Le taux dépend de la nature de l\'activité (vente, prestation commerciale ou artisanale, profession libérale) et des options choisies. Le taux en vigueur est publié sur autoentrepreneur.urssaf.fr. Le champ du calculateur est modifiable pour reprendre ce taux.',
  },
  {
    question: 'Le TJM inclut-il la TVA ?',
    answer: 'Non. Le résultat est un tarif hors taxes. Un freelance en franchise en base de TVA facture ce montant sans TVA, un freelance assujetti ajoute la TVA sur la facture.',
  },
  {
    question: 'Le TJM calculé est-il un minimum ou un tarif de marché ?',
    answer: 'C\'est un minimum de rentabilité pour atteindre le revenu net voulu. Le tarif de marché de ton métier se vérifie séparément, par exemple avec la grille par métier de l\'article sur le taux journalier moyen.',
  },
]

export default function CalculateurTjmPage() {
  const faqJsonLd = buildFaqJsonLd(faqs)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '' },
    { name: 'Outils', path: '/outils' },
    { name: 'Calculateur de TJM', path: '/outils/calculateur-tjm' },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-500 mb-6" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:underline">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/outils" className="hover:underline">Outils</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">Calculateur de TJM</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Calculateur de TJM freelance</h1>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
          <p className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-2">En bref</p>
          <p className="text-gray-800">
            Le TJM minimum se calcule en divisant le chiffre d&apos;affaires nécessaire (revenu net et charges, majorés des cotisations) par le nombre de jours réellement facturables. Avec les valeurs par défaut ci-dessous (36 000 euros nets, 22 % de cotisations, 3 000 euros de charges, 20 % de temps non facturable), le résultat est de 314 euros par jour sur 159 jours facturables.
          </p>
        </div>

        <TjmCalculator />

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Lire le résultat</h2>
          <p className="text-gray-700 mb-3">
            Le temps non facturable pèse autant que les cotisations. Passer de 20 % à 30 % de temps non facturable retire 20 jours facturables sur 159 et fait monter le TJM minimum d&apos;environ 14 % (de 314 à 360 euros). Prospecter, chiffrer des devis, relancer des factures et tenir la comptabilité occupent des journées qui ne produisent aucun chiffre d&apos;affaires.
          </p>
          <p className="text-gray-700 mb-3">
            Pour comparer le résultat au marché, la grille par métier est dans l&apos;article{' '}
            <Link href="/blog/taux-journalier-moyen-freelance" className="text-blue-600 hover:underline">taux journalier moyen d&apos;un freelance</Link>.
            Les cotisations sont détaillées dans{' '}
            <Link href="/blog/cotisations-sociales-freelance-guide" className="text-blue-600 hover:underline">cotisations sociales d&apos;un freelance</Link>.
          </p>
          <p className="text-gray-700">
            Une fois le tarif fixé, la facture se prépare avec le{' '}
            <Link href="/outils/modele-facture" className="text-blue-600 hover:underline">générateur de modèle de facture</Link>,
            ou avec un <Link href="/comparatif" className="text-blue-600 hover:underline">logiciel de facturation</Link> qui numérote et conserve les factures.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="font-semibold text-gray-900">{f.question}</h3>
                <p className="text-gray-700 mt-1">{f.answer}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-8">Calculateur mis en ligne le 15 décembre 2026. Les calculs s&apos;exécutent dans ton navigateur, aucune donnée n&apos;est envoyée.</p>
        </section>
      </main>
    </>
  )
}
