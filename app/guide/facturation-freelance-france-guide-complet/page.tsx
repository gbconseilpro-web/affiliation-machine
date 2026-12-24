import type { Metadata } from 'next'
import Link from 'next/link'
import {
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
  buildMetadata,
} from '@/lib/seo'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://facturationpro.com'

export const metadata: Metadata = buildMetadata({
  title: 'Facturation freelance en France : guide complet 2026',
  description: 'Facturation du freelance en France : mentions obligatoires, TVA, logiciels, facture électronique 2027, modèles gratuits et conseils pratiques.',
  path: '/guide/facturation-freelance-france-guide-complet',
  type: 'article',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
})

const faqs = [
  {
    question: 'Quelles sont les mentions obligatoires sur une facture de freelance ?',
    answer: 'Une facture de freelance doit comporter : votre nom ou denomination sociale, adresse, SIREN/SIRET, numero de TVA intracommunautaire si assujetti, date et numero de facture sequentiel, coordonnees du client, description de la prestation, prix unitaire HT, taux de TVA applicable ou mention "TVA non applicable, article 293 B du CGI" pour les micro-entrepreneurs en franchise, montant total HT et TTC, date de paiement et conditions (notamment les penalites de retard et indemnite forfaitaire de 40 euros pour frais de recouvrement).',
  },
  {
    question: 'Un freelance en micro-entreprise doit-il facturer la TVA ?',
    answer: 'En franchise de TVA (chiffre d\'affaires inferieur a 37 500 euros pour les prestations de services en 2026), le freelance micro-entrepreneur ne facture pas la TVA et indique la mention "TVA non applicable, article 293 B du CGI". Au-dela du seuil, il devient assujetti a la TVA au taux de 20 % pour la majorite des prestations intellectuelles.',
  },
  {
    question: 'Quelle est la difference entre une facture et un devis pour un freelance ?',
    answer: 'Le devis est un document commercial non definitif qui engage le freelance sur un prix et une prestation. La facture est le document comptable et fiscal officiel emis apres la realisation de la prestation (ou a la livraison). La facture doit imperativement comporter un numero sequentiel unique, une date et les mentions legales obligatoires.',
  },
  {
    question: 'Un freelance est-il oblige de passer a la facturation electronique en 2027 ?',
    answer: 'Oui, si vous etes assujetti a la TVA. La reforme oblige toutes les entreprises assujetties (y compris les freelances en SASU, EURL ou micro-entrepreneurs ayant depasse le seuil de franchise) a emettre et recevoir des factures dans un format electronique structure (Factur-X, UBL) via une plateforme agreee. Les micro-entrepreneurs sous le seuil de franchise de TVA ne sont pas concernes par l\'obligation d\'emission.',
  },
  {
    question: 'Quel logiciel de facturation choisir quand on est freelance ?',
    answer: 'Pour un freelance, les criteres cles sont : conformite TVA et prochaine conformite facturation electronique, simplicite d\'utilisation, rapport qualite-prix. Indy et Tiime sont reconnus pour les independants avec besoins comptables integres. Pennylane et Axonaut conviennent aux freelances avec plusieurs clients et projets simultanement. Finom et Shine combinent compte pro et facturation. Freebe est specialise pour les micro-entrepreneurs.',
  },
  {
    question: 'Comment numerote-t-on les factures en tant que freelance ?',
    answer: 'La numerotation doit suivre une sequence chronologique continue sans rupture ni doublon. Le format est libre mais la sequence doit etre monotone croissante. Exemple : FACT-2026-001, FACT-2026-002, etc. Il est interdit de supprimer ou modifier une facture emise. En cas d\'erreur, vous etablissez une facture avoir puis une nouvelle facture corrigee.',
  },
  {
    question: 'Quelles sont les penalites de retard a mentionner sur une facture B2B ?',
    answer: 'Pour toute facture B2B (entre professionnels), vous devez mentionner le taux des penalites de retard applicables en cas de non-paiement a l\'echeance (au minimum 3 fois le taux d\'interet legal en vigueur) ainsi que l\'indemnite forfaitaire pour frais de recouvrement de 40 euros. Pour les clients particuliers (B2C), ces mentions ne sont pas obligatoires.',
  },
  {
    question: 'Combien de temps doit-on conserver ses factures en tant que freelance ?',
    answer: 'Les factures doivent etre conservees 10 ans a compter de la cloture de l\'exercice comptable auquel elles se rapportent. Cette obligation s\'applique aussi bien aux factures emises qu\'aux factures recues. Pour les factures electroniques, l\'archivage doit garantir l\'integrite et la lisibilite du document sur toute la duree.',
  },
]

const sections = [
  {
    id: 'mentions-obligatoires',
    title: '1. Les mentions obligatoires sur une facture de freelance',
    anchor: 'mentions',
  },
  {
    id: 'tva-freelance',
    title: '2. TVA pour les freelances : franchise, assujettissement et taux',
    anchor: 'tva',
  },
  {
    id: 'numerotation-factures',
    title: '3. Numerotation et sequencement des factures',
    anchor: 'numerotation',
  },
  {
    id: 'delais-paiement',
    title: '4. Delais de paiement et penalites de retard',
    anchor: 'delais',
  },
  {
    id: 'facture-electronique',
    title: '5. Facture electronique 2027 : ce que change la reforme pour les freelances',
    anchor: 'electronique',
  },
  {
    id: 'meilleurs-logiciels',
    title: '6. Meilleurs logiciels de facturation pour freelance en 2026',
    anchor: 'logiciels',
  },
  {
    id: 'statuts-juridiques',
    title: '7. Facturation selon le statut juridique : micro-entrepreneur, SASU, EURL',
    anchor: 'statuts',
  },
  {
    id: 'facture-avoir',
    title: '8. Facture avoir, annulation et modification',
    anchor: 'avoir',
  },
  {
    id: 'archivage',
    title: '9. Archivage et conservation des factures',
    anchor: 'archivage',
  },
]

const softwareList = [
  {
    name: 'Indy',
    slug: 'indy',
    description: 'Comptabilite et facturation tout-en-un pour les independants en BNC. Synchronisation bancaire automatique, declaration de charges, tableaux de bord fiscaux.',
    link: 'https://www.indy.fr/?ae=2183',
    best_for: 'Professions liberales, BNC',
  },
  {
    name: 'Tiime',
    slug: 'tiime',
    description: 'Application mobile-first avec comptabilite integree. Tres appreciee des micro-entrepreneurs et freelances souhaitant une solution simple et mobile.',
    link: 'https://c3po.link/QsBurabSNE',
    best_for: 'Micro-entrepreneurs, mobilite',
  },
  {
    name: 'Pennylane',
    slug: 'pennylane',
    description: 'Outil complet de comptabilite et facturation pour les TPE et freelances. Collaboration en temps reel avec l\'expert-comptable, tableaux de bord avances.',
    link: 'https://www.pennylane.com/',
    best_for: 'SASU, EURL avec expert-comptable',
  },
  {
    name: 'Axonaut',
    slug: 'axonaut',
    description: 'CRM et facturation integres pour les freelances avec plusieurs clients. Gestion de projets, devis, factures et suivi des paiements dans un seul outil.',
    link: 'https://axonaut.com/?a=B7B10H14AC',
    best_for: 'Freelances multi-clients',
  },
  {
    name: 'Finom',
    slug: 'finom',
    description: 'Compte pro et facturation combinees. Paiements instantanes, carte VISA, facturation integree et tableau de bord de tresorerie en temps reel.',
    link: 'https://i07o.xyz/6af5b939b3f45',
    best_for: 'Freelances souhaitant un compte pro + facturation',
  },
  {
    name: 'Shine',
    slug: 'shine',
    description: 'Compte bancaire professionnel avec facturation integree, adapte aux auto-entrepreneurs et micro-entreprises. Interface simple et accompagnement administratif.',
    link: 'https://c3po.link/nQR5AyKCjc',
    best_for: 'Auto-entrepreneurs, simplicite',
  },
  {
    name: 'Sellsy',
    slug: 'sellsy',
    description: 'Solution CRM, facturation et comptabilite pour les entreprises en croissance. Automatisation des relances, workflows et suivi commercial avance.',
    link: 'https://go.sellsy.com/landing/indirect-sellsy-partner-program?kfl_ln=gb-conseil',
    best_for: 'Freelances avec equipe ou en croissance',
  },
]

export default function PillarGuidePage() {
  const faqJsonLd = buildFaqJsonLd(faqs)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Accueil', url: `${SITE_URL}/` },
    { name: 'Guides', url: `${SITE_URL}/guide` },
    { name: 'Guide complet facturation freelance France', url: `${SITE_URL}/guide/facturation-freelance-france-guide-complet` },
  ])

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Facturation freelance en France : guide complet 2026',
    description: 'Facturation du freelance en France : mentions obligatoires, TVA, logiciels, facture électronique 2027, modèles gratuits et conseils pratiques.',
    author: {
      '@type': 'Person',
      name: 'Guillaume Berthier',
      url: `${SITE_URL}/auteur`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'FacturationPro',
      url: SITE_URL,
    },
    datePublished: '2026-12-04',
    dateModified: '2026-12-04',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/guide/facturation-freelance-france-guide-complet`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-1 items-center">
                <li><Link href="/" className="hover:text-blue-600">Accueil</Link></li>
                <li className="mx-1 text-gray-300">/</li>
                <li><Link href="/guide" className="hover:text-blue-600">Guides</Link></li>
                <li className="mx-1 text-gray-300">/</li>
                <li className="text-gray-700 font-medium">Facturation freelance France</li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
              Guide complet
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Facturation freelance en France : guide complet 2026
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Que vous soyez micro-entrepreneur, en SASU ou en EURL, ce guide couvre tout ce que vous devez savoir sur la facturation freelance en France : mentions obligatoires, TVA, numerotation, reforme electronique 2027, choix du logiciel et archivage.
            </p>

            {/* En bref */}
            <div className="bg-white border border-blue-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-base font-semibold text-blue-800 mb-3">En bref</h2>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  <span>Une facture de freelance doit comporter au minimum 12 mentions obligatoires (SIREN, TVA, penalites de retard...)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  <span>En franchise de TVA sous 37 500 euros de CA (2026), vous n'encaissez pas la TVA mais devez le mentionner</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  <span>La facture electronique obligatoire entre en vigueur pour les freelances assujettis a la TVA a partir de 2027</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  <span>Indy, Tiime, Pennylane et Finom sont les logiciels les plus utilises par les freelances en France</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold mt-0.5">✓</span>
                  <span>Conservation obligatoire des factures : 10 ans a compter de la cloture de l'exercice</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Sommaire */}
        <section className="py-10 px-4 bg-gray-50 border-y border-gray-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">Sommaire du guide</h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.anchor}`}
                    className="flex items-start gap-2 text-blue-600 hover:text-blue-800 hover:underline text-sm"
                  >
                    <span className="font-semibold mt-0.5 shrink-0">{s.title.split('.')[0]}.</span>
                    <span>{s.title.split('. ').slice(1).join('. ')}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contenu principal */}
        <article className="max-w-4xl mx-auto px-4 py-12 prose prose-blue prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:text-gray-700 prose-li:text-gray-700 max-w-none">

          {/* Section 1 : Mentions obligatoires */}
          <section id="mentions" className="mb-14">
            <h2>1. Les mentions obligatoires sur une facture de freelance</h2>
            <p>
              La loi francaise impose un cadre strict pour les factures professionnelles. Une facture incomplete peut etre refusee par votre client ou entrainer un redressement fiscal. Voici les mentions que toute facture de freelance doit comporter :
            </p>

            <div className="not-prose bg-blue-50 rounded-xl p-6 my-6 border border-blue-100">
              <h3 className="text-base font-bold text-gray-900 mb-4">Checklist mentions obligatoires</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Date d\'emission de la facture',
                  'Numero de facture (sequentiel unique)',
                  'Votre nom ou denomination sociale',
                  'Votre adresse professionnelle',
                  'Votre numero SIREN ou SIRET',
                  'Votre numero de TVA intracommunautaire (si assujetti)',
                  'Nom et adresse de votre client',
                  'Date de la prestation ou de la livraison',
                  'Description precise de la prestation',
                  'Prix unitaire HT et quantite',
                  'Taux et montant de TVA (ou mention d\'exoneration)',
                  'Montant total TTC',
                  'Date d\'echeance de paiement',
                  'Taux des penalites de retard',
                  'Indemnite forfaitaire de recouvrement (40 euros, B2B uniquement)',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-green-500 font-bold text-sm mt-0.5">✓</span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <h3>Mention TVA pour les micro-entrepreneurs en franchise</h3>
            <p>
              Si votre chiffre d'affaires reste sous le seuil de franchise de TVA (37 500 euros pour les prestations de services en 2026), vous ne facturez pas la TVA. Vous devez alors obligatoirement mentionner sur chaque facture : <strong>"TVA non applicable, article 293 B du CGI"</strong>.
            </p>
            <p>
              L'absence de cette mention peut etre sanctionnee. Elle informe votre client qu'aucune TVA ne peut etre deduite sur cette facture.
            </p>

            <h3>Le numero SIREN vs SIRET</h3>
            <p>
              Le SIREN (9 chiffres) identifie votre entreprise. Le SIRET (14 chiffres = SIREN + code etablissement) identifie un etablissement precis. Pour un freelance independant avec un seul etablissement, les deux sont equvalents en pratique. Sur la facture, indiquez le SIRET de preference.
            </p>

            <div className="not-prose bg-yellow-50 border border-yellow-200 rounded-xl p-5 my-6">
              <p className="text-sm font-semibold text-yellow-800 mb-1">A savoir</p>
              <p className="text-sm text-yellow-900">
                Si vous venez de creer votre micro-entreprise et n'avez pas encore recu votre SIRET, vous pouvez indiquer "Numero SIRET en cours d'attribution" et l'ajouter des reception. Ne bloquez pas la facturation pour autant.
              </p>
            </div>
          </section>

          {/* Section 2 : TVA */}
          <section id="tva" className="mb-14">
            <h2>2. TVA pour les freelances : franchise, assujettissement et taux</h2>

            <p>
              La TVA est l'un des sujets les plus frequemment mal compris par les freelances debutants. Voici les regles essentielles.
            </p>

            <h3>Le regime de franchise en base de TVA</h3>
            <p>
              La majorite des micro-entrepreneurs demarrent en franchise de TVA. Ce regime vous dispense de collecter et de reverser la TVA, a condition de rester sous les seuils annuels (2026) :
            </p>
            <ul>
              <li><strong>Prestations de services (consultants, developpeurs, graphistes...) :</strong> 37 500 euros de CA annuel</li>
              <li><strong>Ventes de marchandises :</strong> 85 000 euros de CA annuel</li>
              <li><strong>Avocats, auteurs, artistes :</strong> seuil specifique de 50 000 euros</li>
            </ul>
            <p>
              Si vous depassez le seuil en cours d'annee, vous devenez assujetti a la TVA a partir du 1er jour du mois suivant le depassement.
            </p>

            <h3>Devenir assujetti a la TVA</h3>
            <p>
              Lorsque vous depassez le seuil ou que vous optez pour l'assujettissement volontaire (parfois avantageux pour recuprer la TVA sur vos achats), vous devez :
            </p>
            <ol>
              <li>Demander un numero de TVA intracommunautaire aupres de votre SIE (Service des Impots des Entreprises)</li>
              <li>Facturer la TVA a 20 % sur vos prestations (taux normal pour les services intellectuels)</li>
              <li>Reverser la TVA collectee nette de la TVA deductible sur vos achats</li>
              <li>Deposer des declarations de TVA periodiques (mensuelle, trimestrielle ou annuelle selon votre regime)</li>
            </ol>

            <p>
              Le regime simplifie de TVA, qui permettait une declaration annuelle (CA12), est supprime au 1er janvier 2027 : les entreprises qui facturent la TVA passent a la CA3, trimestrielle par defaut. Voir <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin de la CA12 et le calendrier 2027</a> et <a href="/blog/declaration-ca3-comment-la-remplir">comment remplir la declaration CA3</a>. La franchise en base n&apos;est pas concernee.
            </p>

            <h3>Taux de TVA applicables aux freelances</h3>
            <div className="not-prose overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="text-left p-3 border border-blue-200 font-semibold">Type de prestation</th>
                    <th className="text-left p-3 border border-blue-200 font-semibold">Taux TVA</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Conseil, informatique, design, marketing', '20 %'],
                    ['Formations professionnelles agreees', '0 % (exonere)'],
                    ['Travaux de renovation de logement', '10 % ou 5,5 %'],
                    ['Ventes de livres numeriques', '5,5 %'],
                    ['Presse en ligne', '2,1 %'],
                  ].map(([type, taux], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 text-gray-700">{type}</td>
                      <td className="p-3 border border-gray-200 font-semibold text-gray-900">{taux}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3 : Numerotation */}
          <section id="numerotation" className="mb-14">
            <h2>3. Numerotation et sequencement des factures</h2>
            <p>
              La numerotation des factures est une obligation legale en France. Chaque facture doit avoir un numero unique suivant une sequence chronologique continue et sans rupture.
            </p>

            <h3>Format du numero de facture</h3>
            <p>
              La loi ne prescrit pas de format obligatoire, mais voici les bonnes pratiques :
            </p>
            <ul>
              <li><strong>Format annuel :</strong> FACT-2026-001, FACT-2026-002... (recommande : remise a zero chaque annee)</li>
              <li><strong>Format continu :</strong> 00001, 00002... (jamais remis a zero)</li>
              <li><strong>Format client :</strong> CLI-NOM-001 (si vous travaillez avec peu de clients stables)</li>
            </ul>
            <p>
              L'essentiel est la coherence : choisissez un format et tenez-vous y. Votre logiciel de facturation genere automatiquement ce numero.
            </p>

            <h3>Que faire en cas d'erreur sur une facture ?</h3>
            <p>
              Une facture emise ne peut pas etre supprimee ni modifiee. Si elle comporte une erreur :
            </p>
            <ol>
              <li>Emettez une <strong>facture avoir</strong> (credit note) qui annule totalement ou partiellement la facture initiale</li>
              <li>Si necessaire, emettez une nouvelle facture corrigee avec un nouveau numero</li>
              <li>Conservez toutes les traces (facture initiale, avoir, nouvelle facture) dans votre comptabilite</li>
            </ol>
          </section>

          {/* Section 4 : Delais de paiement */}
          <section id="delais" className="mb-14">
            <h2>4. Delais de paiement et penalites de retard</h2>
            <p>
              Les delais de paiement entre professionnels sont encadres par la loi LME (2008) et ses evolutions successives.
            </p>

            <h3>Delais legaux</h3>
            <ul>
              <li><strong>Delai de droit commun :</strong> 30 jours apres la date de reception des marchandises ou d'execution de la prestation</li>
              <li><strong>Delai maximum contractuel :</strong> 60 jours calendaires a compter de la date d'emission de la facture (ou 45 jours fin de mois)</li>
              <li><strong>Delai avec les grandes entreprises :</strong> les memes plafonds s'appliquent, les derogations sectorielles exceptees</li>
            </ul>

            <h3>Penalites obligatoires a mentionner</h3>
            <p>
              Pour toute facture B2B, vous devez mentionner :
            </p>
            <ul>
              <li>Le taux des penalites de retard (au minimum 3 fois le taux d'interet legal en vigueur, soit environ 10 % en 2026)</li>
              <li>L'<strong>indemnite forfaitaire de 40 euros</strong> pour frais de recouvrement (automatiquement due sans mise en demeure prealable)</li>
            </ul>

            <div className="not-prose bg-green-50 border border-green-200 rounded-xl p-5 my-6">
              <p className="text-sm font-semibold text-green-800 mb-2">Exemple de mention a inserer sur vos factures B2B</p>
              <p className="text-sm text-green-900 font-mono bg-white rounded p-3 border border-green-200">
                "En cas de retard de paiement, des penalites de retard au taux annuel de [taux = 3 x taux legal en vigueur] seront appliquees, ainsi qu'une indemnite forfaitaire pour frais de recouvrement de 40 euros (D. 441-6 du Code de commerce)."
              </p>
            </div>
          </section>

          {/* Section 5 : Facture electronique */}
          <section id="electronique" className="mb-14">
            <h2>5. Facture electronique 2027 : ce que change la reforme pour les freelances</h2>
            <p>
              La France impose progressivement la facturation electronique entre entreprises assujetties a la TVA. Cette reforme majeure concerne directement les freelances en SASU, EURL ou micro-entrepreneurs ayant depasse le seuil de franchise.
            </p>

            <h3>Calendrier de la reforme</h3>
            <div className="not-prose overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="text-left p-3 border border-blue-200 font-semibold">Date</th>
                    <th className="text-left p-3 border border-blue-200 font-semibold">Obligation</th>
                    <th className="text-left p-3 border border-blue-200 font-semibold">Qui est concerne</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['1er septembre 2026', 'Reception de factures electroniques', 'Toutes les entreprises assujetties a la TVA'],
                    ['1er septembre 2026', 'Emission de factures electroniques', 'Grandes entreprises (500+ salaries)'],
                    ['1er septembre 2027', 'Emission de factures electroniques', 'ETI (250-499 salaries)'],
                    ['1er septembre 2027', 'Emission de factures electroniques', 'PME, TPE et micro-entrepreneurs assujettis a la TVA'],
                  ].map(([date, obligation, qui], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-semibold text-blue-700">{date}</td>
                      <td className="p-3 border border-gray-200 text-gray-700">{obligation}</td>
                      <td className="p-3 border border-gray-200 text-gray-600">{qui}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Freelances en franchise de TVA : pas d'obligation d'emission</h3>
            <p>
              Si votre chiffre d'affaires reste sous le seuil de franchise de TVA, vous n'etes pas concerne par l'obligation d'emission. En revanche, vous devrez etre capable de <strong>recevoir</strong> des factures electroniques de vos fournisseurs assujettis des septembre 2026.
            </p>

            <h3>Les formats de facture electronique acceptes</h3>
            <ul>
              <li><strong>Factur-X :</strong> format hybride (PDF lisible + donnees XML). Le plus repandu en France, genere directement par la plupart des logiciels de facturation.</li>
              <li><strong>UBL (Universal Business Language) :</strong> format XML pur, standard europeen</li>
              <li><strong>CII (Cross Industry Invoice) :</strong> format XML pur, standard international</li>
            </ul>

            <div className="not-prose bg-blue-50 border border-blue-200 rounded-xl p-5 my-6">
              <p className="text-sm font-semibold text-blue-800 mb-2">Action recommandee maintenant</p>
              <p className="text-sm text-blue-900">
                Verifiez que votre logiciel de facturation est compatible avec Factur-X et qu'il est soit lui-meme une PDP (Plateforme de Dematerialisation Partenaire) certifiee, soit connecte a une PDP agreee. Indy, Tiime, Pennylane et Sellsy sont deja sur cette trajectoire.
              </p>
            </div>

            <p>
              Pour en savoir plus sur cette reforme, consultez notre <Link href="/guide" className="text-blue-600 hover:underline">guide complet de la facturation electronique obligatoire 2026-2028</Link>.
            </p>
          </section>

          {/* Section 6 : Logiciels */}
          <section id="logiciels" className="mb-14">
            <h2>6. Meilleurs logiciels de facturation pour freelance en 2026</h2>
            <p>
              Choisir le bon logiciel de facturation est une decision structurante. Il vous accompagnera plusieurs annees, impactera votre conformite fiscale et determinera la fluidite de votre gestion quotidienne.
            </p>

            <div className="not-prose grid grid-cols-1 gap-4 my-6">
              {softwareList.map((soft) => (
                <a
                  key={soft.slug}
                  href={soft.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="group block bg-white border border-gray-200 hover:border-blue-300 hover:shadow-md rounded-xl p-5 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900 text-base group-hover:text-blue-700">{soft.name}</span>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{soft.best_for}</span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{soft.description}</p>
                    </div>
                    <span className="text-blue-500 shrink-0 mt-1 text-sm font-medium group-hover:translate-x-1 transition-transform">Voir &rarr;</span>
                  </div>
                </a>
              ))}
            </div>

            <p>
              Pour une comparaison detaillee, consultez notre <Link href="/comparatif" className="text-blue-600 hover:underline">comparatif complet des logiciels de facturation</Link> ou les fiches avis individuelles sur chaque logiciel.
            </p>
          </section>

          {/* Section 7 : Statuts */}
          <section id="statuts" className="mb-14">
            <h2>7. Facturation selon le statut juridique : micro-entrepreneur, SASU, EURL</h2>

            <div className="not-prose grid gap-4 my-6">
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-semibold text-blue-700 mb-2">Micro-entrepreneur (auto-entrepreneur)</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  La micro-entreprise est le statut le plus simple pour demarrer en freelance. Sur la facture : SIREN obligatoire, mention de franchise TVA si applicable, pas de bilan comptable a produire. Les seuils de CA limitent la croissance mais la gestion est minimale.
                </p>
              </div>
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-semibold text-blue-700 mb-2">SASU (Societe par Actions Simplifiee Unipersonnelle)</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  La SASU est le statut favori des freelances avec un CA eleve ou souhaitant optimiser leur remuneration (salaire + dividendes). Sur la facture : denomination sociale (ex. : "NOM SAS"), capital social, numero SIREN, numero TVA intracommunautaire, siege social. Comptabilite obligatoire (expert-comptable recommande).
                </p>
              </div>
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-semibold text-blue-700 mb-2">EURL (Entreprise Unipersonnelle a Responsabilite Limitee)</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  L'EURL fonctionne comme une SARL a associe unique. Charges sociales plus elevees qu'en SASU pour le gerant majoritaire, mais option IS possible. Memes exigences de facturation que la SASU. Adapte aux artisans et aux activites avec des charges deductibles importantes.
                </p>
              </div>
            </div>

            <h3>Tableau comparatif simplifie</h3>
            <div className="not-prose overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 border border-gray-200 font-semibold">Critere</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">Micro-entrepreneur</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">SASU</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">EURL</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Plafond de CA', '37 500 euros (services)', 'Illimite', 'Illimite'],
                    ['TVA', 'Franchise possible', 'Assujetti', 'Assujetti'],
                    ['Mention TVA facture', 'Article 293 B si applicable', 'Numero TVA obligatoire', 'Numero TVA obligatoire'],
                    ['Complexite gestion', 'Faible', 'Elevee', 'Elevee'],
                    ['Charges sociales', '~22 % du CA', '~75 % du salaire net', '~45 % du salaire net'],
                  ].map(([critere, micro, sasu, eurl], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-semibold text-gray-800">{critere}</td>
                      <td className="p-3 border border-gray-200 text-gray-700">{micro}</td>
                      <td className="p-3 border border-gray-200 text-gray-700">{sasu}</td>
                      <td className="p-3 border border-gray-200 text-gray-700">{eurl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 8 : Facture avoir */}
          <section id="avoir" className="mb-14">
            <h2>8. Facture avoir, annulation et modification</h2>
            <p>
              La facture avoir (ou note de credit) est le seul moyen legal d'annuler ou corriger une facture deja emise. Elle impacte votre comptabilite TVA et doit etre conservee comme toute facture.
            </p>

            <h3>Quand emettre une facture avoir ?</h3>
            <ul>
              <li>Annulation totale d'une prestation ou commande</li>
              <li>Remise ou rabais accorde apres emission de la facture initiale</li>
              <li>Retour de marchandises ou correction d'une erreur de prix</li>
              <li>Regularisation suite a un litige client</li>
            </ul>

            <h3>Contenu d'une facture avoir</h3>
            <p>
              La facture avoir doit mentionner les memes elements qu'une facture classique, plus la reference a la facture initiale qu'elle annule ou corrige. Le montant figure generalement en negatif ou avec la mention "Avoir".
            </p>

            <p>
              Pour les etapes detaillees, consultez notre article complet : <Link href="/blog/facture-avoir-comment-faire" className="text-blue-600 hover:underline">Facture avoir : comment faire et modele gratuit</Link>.
            </p>
          </section>

          {/* Section 9 : Archivage */}
          <section id="archivage" className="mb-14">
            <h2>9. Archivage et conservation des factures</h2>
            <p>
              La conservation des factures est une obligation legale en France. Les durees varient selon la nature du document :
            </p>

            <div className="not-prose overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="text-left p-3 border border-blue-200 font-semibold">Type de document</th>
                    <th className="text-left p-3 border border-blue-200 font-semibold">Duree de conservation</th>
                    <th className="text-left p-3 border border-blue-200 font-semibold">Base legale</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Factures clients et fournisseurs', '10 ans a compter de la cloture de l\'exercice', 'Code de commerce'],
                    ['Contrats commerciaux', '5 ans apres echeance', 'Code civil'],
                    ['Documents comptables', '10 ans', 'Code de commerce'],
                    ['Bulletins de salaire (si employe)', '5 ans', 'Code du travail'],
                  ].map(([type, duree, base], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-3 border border-gray-200 font-semibold text-gray-800">{type}</td>
                      <td className="p-3 border border-gray-200 text-gray-700">{duree}</td>
                      <td className="p-3 border border-gray-200 text-gray-600 italic">{base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Archivage des factures electroniques</h3>
            <p>
              Pour les factures electroniques, la conservation doit garantir trois proprietes : l'<strong>integrite</strong> (le document n'a pas ete modifie), l'<strong>authenticite</strong> (l'emetteur est bien celui qu'il pretend etre) et la <strong>lisibilite</strong> (le document reste lisible sur toute la duree). Un simple export PDF dans un dossier cloud ne suffit pas : utilisez votre logiciel de facturation qui integre generalement un module d'archivage probatoire.
            </p>
          </section>

          {/* FAQ */}
          <section className="mb-14">
            <h2>Questions frequentes sur la facturation freelance en France</h2>
            <div className="not-prose space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden group">
                  <summary className="p-5 cursor-pointer font-semibold text-gray-900 hover:bg-gray-100 flex items-center justify-between gap-4 list-none">
                    <span>{faq.question}</span>
                    <span className="text-blue-500 shrink-0 text-lg font-light">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-gray-700 leading-relaxed border-t border-gray-200 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* CTA final */}
          <section className="not-prose bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center my-10">
            <h2 className="text-2xl font-bold mb-3">Comparez les logiciels de facturation</h2>
            <p className="text-blue-100 mb-6 text-base leading-relaxed max-w-xl mx-auto">
              Trouvez le logiciel adapte a votre statut et a votre volume de facturation : micro-entrepreneur, SASU, EURL, independant liberal.
            </p>
            <Link
              href="/comparatif"
              className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors text-base"
            >
              Voir le comparatif complet
            </Link>
          </section>

          {/* Articles lies */}
          <section className="not-prose">
            <h2 className="text-xl font-bold text-gray-900 mb-5">Articles lies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { href: '/blog/creer-facture-conforme-france', label: 'Comment creer une facture conforme en France' },
                { href: '/blog/facture-avoir-comment-faire', label: 'Facture avoir : comment faire' },
                { href: '/blog/facture-tva-intracommunautaire-autoliquidation', label: 'Facture TVA intracommunautaire et autoliquidation' },
                { href: '/blog/logiciel-facturation-auto-entrepreneur-gratuit', label: 'Logiciel de facturation gratuit pour auto-entrepreneur' },
                { href: '/blog/plateforme-dematerialisation-partenaire-pdp', label: 'PDP : qu\'est-ce que c\'est et comment choisir' },
                { href: '/guide', label: 'Guide facturation electronique obligatoire 2026-2028' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 rounded-xl text-sm font-medium text-gray-700 hover:text-blue-700 transition-all"
                >
                  <span className="text-blue-400">&#8594;</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </section>

        </article>
      </main>
    </>
  )
}
