import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata, buildBreadcrumbJsonLd } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = buildMetadata({
  title: 'Outils gratuits pour freelances : TJM et modèle de facture',
  description: 'Calculateur de TJM et générateur de modèle de facture, gratuits et sans inscription, pour freelances et auto-entrepreneurs.',
  path: '/outils',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
})

export default function OutilsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', path: '' },
    { name: 'Outils', path: '/outils' },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Outils gratuits</h1>
        <ul className="grid md:grid-cols-2 gap-4">
          <li className="border border-gray-200 rounded-xl p-5">
            <Link href="/outils/calculateur-tjm" className="text-lg font-semibold text-blue-600 hover:underline">Calculateur de TJM</Link>
            <p className="text-gray-700 mt-2 text-sm">Tarif journalier minimum à partir du revenu net voulu, des cotisations, des charges et des jours facturables.</p>
          </li>
          <li className="border border-gray-200 rounded-xl p-5">
            <Link href="/outils/modele-facture" className="text-lg font-semibold text-blue-600 hover:underline">Modèle de facture</Link>
            <p className="text-gray-700 mt-2 text-sm">Facture avec mentions obligatoires, franchise de TVA, calcul des totaux et export PDF.</p>
          </li>
        </ul>
      </main>
    </>
  )
}
