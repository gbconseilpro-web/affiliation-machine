export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: number
  category: string
  keywords?: string[]
  image?: string
  content: string
  author?: string
  tags?: string[]
  metaTitle?: string
  metaDescription?: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'logiciel-facturation-freelance-2026',
    title: 'Meilleur logiciel de facturation pour freelance en 2026 : comparatif complet (7 outils testés)',
    excerpt: 'Freebe, Pennylane, Indy, Tiime, Shine, Axonaut, Finom : on a testé les 7 solutions leaders pour les indépendants français. Critères, prix, profils, e-facturation 2026/2027 et verdict détaillé.',
    date: '2026-11-03',
    readTime: 22,
    category: 'Comparatifs',
    keywords: ['logiciel facturation freelance', 'meilleur logiciel facturation', 'facturation indépendant 2026', 'comparatif logiciel freelance', 'facturation auto-entrepreneur', 'axonaut freelance', 'finom compte pro freelance'],
    image: '/blog/logiciel-facturation-freelance-2026.svg',
    content: `
<h2>Pourquoi choisir un logiciel de facturation dédié en 2026 ?</h2>
<p>En 2026, utiliser Word ou Excel pour facturer expose un freelance à trois risques concrets : une facture non conforme (mentions légales manquantes = amende jusqu'à 75 000€ pour une personne morale), une numérotation chronologique incorrecte (non conforme au Code général des impôts), et un archivage insuffisant (obligation légale de 10 ans). Un outil dédié automatise tout cela et libère du temps pour l'activité principale.</p>

<p>Autre enjeu de 2026 : la <strong>facturation électronique obligatoire</strong>. Depuis le 1er septembre 2026, toutes les entreprises françaises assujetties à la TVA doivent pouvoir recevoir des factures via une Plateforme de Dématérialisation Partenaire (PDP) ou un Opérateur de Dématérialisation (OD). Pour les freelances en micro-entreprise, l'obligation d'émission arrive en septembre 2027 (grandes entreprises) puis 2028 (TPE/PME). Choisir dès maintenant un outil compatible évite une migration forcée en urgence.</p>

<p>Bonne nouvelle : les meilleures solutions démarrent à 7€/mois, soit moins d'une heure de travail freelance. Et les gains de temps sont réels : comptez 20 minutes par mois au lieu de 2 heures avec Excel, selon les retours de nos utilisateurs.</p>

<h2>Les 5 mentions légales obligatoires sur une facture freelance</h2>
<p>Avant de comparer les outils, voici ce que toute facture émise par un indépendant français doit contenir :</p>
<ul>
<li><strong>Identification complète :</strong> nom/raison sociale, adresse, SIRET, forme juridique (EI, SASU, EURL, micro-entreprise)</li>
<li><strong>Numérotation chronologique :</strong> une séquence unique et sans rupture (ex : FAC-2026-001, FAC-2026-002...)</li>
<li><strong>Identification du client :</strong> raison sociale, adresse, numéro TVA intracommunautaire si applicable</li>
<li><strong>Détail de la prestation :</strong> désignation, quantité, prix unitaire HT, taux de TVA, montant TTC</li>
<li><strong>Mention TVA :</strong> soit le taux applicable, soit "TVA non applicable - art. 293 B du CGI" pour les micro-entrepreneurs sous le seuil de franchise (37 500€ pour les services en 2026)</li>
</ul>
<p>Un bon logiciel de facturation génère toutes ces mentions automatiquement et vous alerte si une information est manquante avant l'envoi.</p>

<h2>Notre méthode de sélection et critères d'évaluation</h2>
<p>Pour ce comparatif, nous avons testé pendant plusieurs semaines les cinq logiciels les plus utilisés par les indépendants français en 2026. Voici les huit critères sur lesquels nous avons évalué chaque solution :</p>
<ul>
<li><strong>Conformité légale :</strong> mentions obligatoires automatiques, numérotation, archivage 10 ans</li>
<li><strong>Compatibilité e-facturation 2026/2027 :</strong> certification PDP/OD ou roadmap claire</li>
<li><strong>Facilité de prise en main :</strong> temps pour créer sa première facture sans formation</li>
<li><strong>Synchronisation bancaire :</strong> qualité de la connexion, catégorisation automatique</li>
<li><strong>Fonctionnalités avancées :</strong> suivi de temps, notes de frais, relances automatiques, devis convertibles</li>
<li><strong>Application mobile :</strong> ergonomie et complétude sur iOS/Android</li>
<li><strong>Rapport qualité/prix :</strong> tarif mensuel vs fonctionnalités réelles</li>
<li><strong>Adaptation au statut :</strong> micro-entrepreneur, EI, SASU, EURL, portage salarial</li>
</ul>

<h2>Comparatif rapide : les 7 meilleurs logiciels en un tableau</h2>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Prix d'entrée</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Essai gratuit</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Synchro bancaire</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">E-fact. 2027</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Profil idéal</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://www.indy.fr/?ae=2183">Indy</a></strong></td>
<td style="padding:10px 12px;">7€/mois</td>
<td style="padding:10px 12px;">30 jours</td>
<td style="padding:10px 12px;">Incluse</td>
<td style="padding:10px 12px;">En cours</td>
<td style="padding:10px 12px;">Micro-entrepreneur, AE</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a></strong></td>
<td style="padding:10px 12px;">9€/mois</td>
<td style="padding:10px 12px;">30 jours</td>
<td style="padding:10px 12px;">Incluse</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Freelance SASU/EURL</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></strong></td>
<td style="padding:10px 12px;">26€/mois</td>
<td style="padding:10px 12px;">14 jours</td>
<td style="padding:10px 12px;">Incluse</td>
<td style="padding:10px 12px;">Certifie</td>
<td style="padding:10px 12px;">Avec expert-comptable</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://c3po.link/QsBurabSNE">Tiime</a></strong></td>
<td style="padding:10px 12px;">Gratuit</td>
<td style="padding:10px 12px;">Oui (complet)</td>
<td style="padding:10px 12px;">Payant</td>
<td style="padding:10px 12px;">Certifie</td>
<td style="padding:10px 12px;">Debutant, budget serre</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://c3po.link/nQR5AyKCjc">Shine</a></strong></td>
<td style="padding:10px 12px;">8€/mois</td>
<td style="padding:10px 12px;">1 mois</td>
<td style="padding:10px 12px;">Incluse (compte)</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Compte pro + facturation</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a></strong></td>
<td style="padding:10px 12px;">34€/mois</td>
<td style="padding:10px 12px;">15 jours</td>
<td style="padding:10px 12px;">Incluse</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">TPE avec CRM + facturation</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F">Finom</a></strong></td>
<td style="padding:10px 12px;">0€/mois</td>
<td style="padding:10px 12px;">Oui (compte gratuit)</td>
<td style="padding:10px 12px;">Incluse</td>
<td style="padding:10px 12px;">En cours</td>
<td style="padding:10px 12px;">Compte pro + facturation EU</td>
</tr>
</tbody>
</table>
</div>

<h2>Indy : le meilleur rapport qualité/prix pour les micro-entrepreneurs</h2>
<p><a href="https://www.indy.fr/?ae=2183">Indy</a> (anciennement Georges) s'est imposé comme la référence pour les auto-entrepreneurs et micro-entrepreneurs français. Avec plus de 200 000 utilisateurs et une interface pensée pour les non-comptables, il couvre l'ensemble du cycle de vie administratif d'une micro-entreprise.</p>

<p><strong>Ce qu'Indy fait mieux que les autres :</strong></p>
<ul>
<li>La <strong>synchronisation bancaire</strong> est la plus rapide et fiable du comparatif : connexion Open Banking en quelques minutes, catégorisation automatique des transactions, rapprochement avec les factures émises</li>
<li>Les <strong>alertes de seuil TVA en temps réel</strong> : vous savez exactement où vous en êtes par rapport au plafond de 37 500€ (services) ou 85 000€ (ventes) à tout moment de l'année</li>
<li>Les <strong>rappels de déclaration URSSAF</strong> : notifications automatiques avant les échéances mensuelles ou trimestrielles, avec le montant à déclarer calculé automatiquement</li>
<li>L'<strong>application mobile</strong> iOS/Android est complète : facturation, suivi des encaissements, synchronisation bancaire, tout est accessible</li>
</ul>

<p><strong>Les limites d'Indy :</strong></p>
<ul>
<li>Le suivi de temps par projet est moins développé que chez Freebe</li>
<li>L'outil est optimisé pour le régime micro : si vous passez en SASU ou EURL, vous devrez migrer vers un outil plus adapté</li>
<li>Pas de signature électronique native sur les devis</li>
</ul>

<p><strong>Prix :</strong> offre Solo à 7€/mois (facturation basique), offre Starter à 12€/mois (synchro bancaire incluse), offre Pro à 20€/mois (tout inclus avec comptabilité). Essai gratuit 30 jours.</p>

<p><strong>Notre verdict :</strong> le choix numéro 1 pour tout micro-entrepreneur ou auto-entrepreneur. Le ROI est immédiat dès la première heure de temps économisée sur les déclarations URSSAF.</p>

<h2>Freebe : la référence pour les freelances en société</h2>
<p>Fondé en 2016, <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> s'est imposé comme la solution premium pour les consultants, développeurs et créatifs qui exercent en SASU ou EURL. Avec plus de 50 000 freelances utilisateurs, il est conçu pour piloter une activité freelance dans sa globalité, pas seulement émettre des factures.</p>

<p><strong>Ce qu'il fait différemment :</strong></p>
<ul>
<li>Le <strong>timer intégré par projet</strong> permet de suivre précisément le temps passé et de calculer automatiquement la rentabilité de chaque mission. Indispensable pour les freelances au forfait ou en régie</li>
<li>La <strong>gestion documentaire complète</strong> : devis, contrats, bons de commande, factures d'acompte, factures de solde, notes de frais, tous les documents d'une mission en un seul endroit</li>
<li>Le <strong>portail client</strong> : vos clients peuvent consulter leurs devis et factures, les valider et les payer en ligne sans passer par email</li>
<li>L'<strong>export comptable standardisé</strong> (FEC, format comptable) pour votre expert-comptable réduit considérablement le temps de préparation de la clôture annuelle</li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>Courbe d'apprentissage un peu plus longue qu'Indy (comptez 30-45 minutes pour bien paramétrer)</li>
<li>L'application mobile, bien que fonctionnelle, manque de quelques fonctionnalités disponibles uniquement sur web</li>
<li>Prix plus élevé que les alternatives si on n'utilise pas les fonctionnalités avancées</li>
</ul>

<p><strong>Prix :</strong> offre Starter à 9,99€/mois (facturation), offre Pro à 19,99€/mois (tout inclus avec comptabilité et suivi de temps). Essai gratuit 30 jours sans carte bancaire.</p>

<p><strong>Notre verdict :</strong> le meilleur choix pour un freelance en SASU ou EURL qui veut piloter sa rentabilité projet par projet. Particulièrement adapté aux consultants, développeurs et créatifs avec plusieurs clients simultanés.</p>

<h2>Pennylane : pour les freelances qui travaillent avec un expert-comptable</h2>
<p><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> a créé une catégorie à part : un outil de comptabilité partagée en temps réel entre le freelance et son expert-comptable. Si vous faites appel à un EC et souhaitez optimiser cette collaboration tout en gardant une vision complète de vos finances, c'est la solution la plus aboutie du marché.</p>

<p><strong>Ce qui le distingue radicalement :</strong></p>
<ul>
<li>L'<strong>interface partagée en temps réel avec l'EC</strong> élimine les échanges par email, les exports Excel et les allers-retours fastidieux. Votre comptable voit les mêmes données que vous, en direct</li>
<li>Les <strong>tableaux de bord financiers</strong> sont les plus complets du comparatif : trésorerie prévisionnelle, TJM moyen, encours clients, marges par projet</li>
<li>La <strong>gestion multi-comptes bancaires</strong> (compte courant, épargne professionnelle, compte étranger) est excellente</li>
<li>La <strong>facturation électronique</strong> est déjà intégrée et certifiée pour les obligations 2026/2027</li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>Le prix est élevé pour un micro-entrepreneur sans expert-comptable : vous payez pour des fonctionnalités collaboratives que vous n'utilisez pas</li>
<li>La prise en main initiale est plus complexe et nécessite souvent un onboarding guidé</li>
<li>L'outil est surdimensionné pour une activité avec peu de factures par mois</li>
</ul>

<p><strong>Prix :</strong> offre Facturation à 19,99€/mois, offre Comptabilité complète à 49,99€/mois. Essai gratuit 14 jours.</p>

<p><strong>Notre verdict :</strong> excellent si vous avez un expert-comptable et souhaitez réduire ses honoraires en réduisant son temps de travail. Trop cher et trop complexe si vous gérez votre comptabilité seul.</p>

<h2>Tiime : la meilleure option gratuite pour débuter</h2>
<p><a href="https://c3po.link/QsBurabSNE">Tiime</a> est le seul outil de notre sélection à proposer une version gratuite réellement utilisable pour une activité débutante. Sa force : l'application mobile, l'une des meilleures du marché pour facturer depuis son smartphone.</p>

<p><strong>Ce qui le distingue :</strong></p>
<ul>
<li>La <strong>version gratuite</strong> permet de créer devis et factures conformes, d'envoyer par email et d'archiver. Suffisant pour démarrer sans budget</li>
<li>L'<strong>application mobile</strong> est la plus intuitive du comparatif pour créer une facture en mobilité : quelques secondes depuis la reconnaissance de l'adresse client jusqu'à l'envoi</li>
<li>La <strong>photo de justificatifs</strong> depuis le mobile : scannez vos notes de frais directement dans l'appli</li>
<li>Tiime est l'un des premiers outils du marché à avoir obtenu la certification pour la <strong>facturation électronique obligatoire 2026/2027</strong></li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>La version gratuite ne propose pas de relances automatiques, de suivi de temps ni de synchronisation bancaire</li>
<li>En passant à la version payante (~14€/mois), Indy devient plus complet pour un tarif similaire</li>
<li>Moins adapté aux freelances en société (SASU, EURL) avec des besoins comptables avancés</li>
</ul>

<p><strong>Prix :</strong> gratuit pour la facturation de base. Version Premium à environ 14€/mois avec synchronisation bancaire et relances. Essai Premium 30 jours.</p>

<p><strong>Notre verdict :</strong> idéal pour tester la facturation en ligne sans engagement. Migrez vers Indy quand votre activité se développe et que vous avez besoin de la synchronisation bancaire et des alertes TVA.</p>

<h2>Shine : le compte pro tout-en-un pour simplifier son setup</h2>
<p><a href="https://c3po.link/nQR5AyKCjc">Shine</a> n'est pas seulement un logiciel de facturation : c'est une néobanque professionnelle qui intègre la facturation dans un compte bancaire dédié. Si vous cherchez à simplifier au maximum votre organisation financière (un seul outil, un seul abonnement), c'est une option très sérieuse.</p>

<p><strong>Ce que Shine apporte de unique :</strong></p>
<ul>
<li>Un <strong>IBAN professionnel français</strong> (Banque de France), une carte Visa Business et des virements SEPA inclus dans l'abonnement mensuel</li>
<li>La <strong>facturation intégrée au compte bancaire</strong> : vos encaissements sont automatiquement réconciliés avec les factures émises, sans synchronisation bancaire externe</li>
<li>Des <strong>outils de gestion fiscale</strong> adaptés aux micro-entrepreneurs : calcul automatique des charges URSSAF, suivi du plafond TVA</li>
<li>L'<strong>assurance RC Pro</strong> incluse dans certaines offres : un avantage rare dans cette catégorie</li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>Shine reste principalement une banque : les fonctionnalités de facturation sont moins riches que chez Freebe ou Indy</li>
<li>Pas de suivi de temps, pas de gestion de projets</li>
<li>L'abonnement bancaire est obligatoire pour accéder aux outils de facturation</li>
</ul>

<p><strong>Prix :</strong> offre Basic à 7,90€/mois (compte bancaire + facturation basique), offre Pro à 11,90€/mois (tout inclus avec RC Pro). Essai gratuit 1 mois.</p>

<p><strong>Notre verdict :</strong> le meilleur choix si vous cherchez à ouvrir un compte bancaire professionnel et gérer votre facturation avec un seul outil et un seul abonnement. Pas le plus puissant en facturation pure, mais le plus simple en setup global.</p>

<h2>Axonaut : CRM et facturation tout-en-un pour les TPE ambitieuses</h2>
<p><a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a> est une solution francaise (Toulouse) qui se distingue en combinant un CRM commercial complet et un outil de facturation dans une interface unifiee. Si vous gerez un pipeline de prospects, des devis complexes avec suivi de relance, et souhaitez avoir visibilite sur votre CA previsionnel en meme temps que vos factures emises, Axonaut est probablement l'outil le plus complet de ce comparatif.</p>

<p><strong>Ce qu'Axonaut apporte de unique :</strong></p>
<ul>
<li>Le <strong>CRM integre</strong> suit vos contacts, opportunites commerciales et l'historique complet de chaque relation client. Un devis cree depuis l'opportunite CRM se transforme en facture en un clic, sans ressaisie</li>
<li>La <strong>gestion des projets et des taches</strong> permet de relier chaque facture a un projet, de suivre la rentabilite et d'affecter du temps. Utile si vous travaillez avec plusieurs collaborateurs</li>
<li>Les <strong>relances automatiques personnalisees</strong> par niveau de retard (J+7, J+15, J+30) avec modeles de mails distincts selon l'anciennete de l'impaye</li>
<li>Un <strong>module de comptabilite simplifie</strong> avec rapprochement bancaire, bilan de tresorerie et preparation des ecritures pour l'expert-comptable</li>
<li>Hebergement 100% francais, RGPD natif, support en francais</li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>Plus cher que les solutions mono-facturation : le prix d'entree de 34€/mois peut sembler eleve pour un freelance solo sans equipe commerciale</li>
<li>L'interface est dense et necessite un temps de parametrage initial (comptez 1 a 2 heures pour configurer correctement produits, taxes, modeles de documents)</li>
<li>Moins adapte aux micro-entrepreneurs sous le regime TVA franchise : les fonctionnalites CRM sont sur-dimensionnees pour une activite unipersonnelle simple</li>
</ul>

<p><strong>Prix :</strong> offre Solo a 34€/mois (1 utilisateur), offre Startup a 54€/mois (3 utilisateurs), offre TPE a 74€/mois (10 utilisateurs). Essai gratuit 15 jours sans carte bancaire.</p>

<p><strong>Notre verdict :</strong> le meilleur choix pour un freelance ou une micro-agence qui gere un pipeline commercial actif avec plusieurs prospects simultanement. L'investissement se justifie quand vous fermez au moins 2 a 3 devis par mois et que le suivi CRM vous fait gagner du temps sur chaque cycle de vente.</p>

<h2>Finom : le compte pro europeen avec facturation integree</h2>
<p><a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F">Finom</a> est une fintech europeenne (Pays-Bas, agrement EMI) qui propose un compte professionnel avec IBAN europeen et un outil de facturation integre. Son positionnement : zero frais sur le compte de base, interface moderne, et ouverture en 15 minutes.</p>

<p><strong>Ce que Finom apporte de specifique :</strong></p>
<ul>
<li>Le <strong>compte gratuit</strong> : IBAN europeen (NL), virements SEPA illimites, carte virtuelle Mastercard. Sans abonnement mensuel sur le plan de base, ce qui en fait le seul outil de ce comparatif utilisable sans budget</li>
<li>La <strong>facturation integree</strong> avec modeles personnalisables, suivi des paiements et relances automatiques. Les encaissements sur le compte Finom sont automatiquement reconcilies avec les factures emises</li>
<li>Un <strong>cashback sur les depenses professionnelles</strong> (0,1% a 3% selon le plan) : les freelances avec des depenses recurrentes (publicite, abonnements SaaS, fournitures) peuvent recuperer entre 50 et 200€/an</li>
<li>L'<strong>ouverture 100% digitale</strong> sans rendez-vous, en francais, pour les residents europeens. Ideel pour les freelances qui travaillent avec des clients dans plusieurs pays de l'UE</li>
</ul>

<p><strong>Les limites :</strong></p>
<ul>
<li>L'IBAN est neerlandais (NL), pas francais (FR). La plupart des entreprises acceptent les IBAN europeens mais quelques administrations ou clients grands comptes peuvent bloquer sur ce point</li>
<li>Pas de depot d'especes possible (compte 100% digital)</li>
<li>Les fonctionnalites comptables sont limitees : pas de FEC, pas d'interface expert-comptable. Pour une SASU ou une EURL avec comptabilite externe, Pennylane ou Freebe restent plus adaptes</li>
<li>La certification e-facturation 2027 n'est pas encore confirmee sur le site officiel</li>
</ul>

<p><strong>Prix :</strong> plan Solo gratuit (compte + facturation basique), plan Start a 14€/mois (relances, plusieurs comptes), plan Scale a 34€/mois (cashback ameliore, comptes multiples). Pas d'engagement.</p>

<p><strong>Notre verdict :</strong> excellent pour un freelance en demarrage qui veut un compte pro gratuit avec facturation integree et travaille regulierement avec des clients europeens. Moins adapte si vous avez besoin d'un IBAN francais ou d'une integration comptable poussee.</p>

<h2>Quel logiciel choisir selon votre profil ?</h2>

<h3>Vous êtes micro-entrepreneur ou auto-entrepreneur</h3>
<p>Votre priorité : un outil qui surveille votre seuil TVA, prépare vos déclarations URSSAF et coûte peu. <strong><a href="https://www.indy.fr/?ae=2183">Indy</a> à 7€/mois</strong> est votre meilleure option. Si vous débutez avec un budget nul, commencez avec <strong>Tiime gratuit</strong>.</p>

<h3>Vous êtes freelance en SASU ou EURL avec plusieurs clients</h3>
<p>Vous avez besoin de suivi de temps, de gestion de projets et d'un export comptable propre pour votre EC. <strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe à 9,99€/mois</a></strong> est fait pour vous.</p>

<h3>Vous travaillez avec un expert-comptable</h3>
<p>L'interface partagée en temps réel de <strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></strong> va réduire le temps de votre EC sur votre dossier, ce qui devrait se traduire par des honoraires moins élevés. L'investissement de 49,99€/mois se justifie si votre EC facture plus de 1 500€/an.</p>

<h3>Vous êtes souvent en déplacement et facturez depuis votre mobile</h3>
<p>L'app mobile de <strong><a href="https://c3po.link/QsBurabSNE">Tiime</a></strong> est la plus intuitive du marché pour créer et envoyer une facture en quelques secondes depuis un chantier ou un rendez-vous client.</p>

<h3>Vous voulez ouvrir un compte pro en meme temps</h3>
<p>Deux options selon votre situation. Si vous restez en France et avez besoin d'un IBAN francais, <strong><a href="https://c3po.link/nQR5AyKCjc">Shine</a></strong> est votre solution : IBAN FR, carte Visa, facturation et gestion des charges URSSAF en un seul abonnement a partir de 8€/mois. Si vous avez des clients europeens et souhaitez demarrer sans budget, <strong><a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F">Finom</a></strong> propose un compte gratuit avec IBAN EU et facturation integree.</p>

<h3>Vous gerez un pipeline commercial avec plusieurs prospects</h3>
<p>Si vous passez du temps a relancer des prospects, a suivre l'etat de vos devis, ou a piloter plusieurs opportunites en parallele, <strong><a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a></strong> est l'outil le plus adapte. Le CRM integre evite les allers-retours entre votre logiciel de facturation et un CRM separe (HubSpot, Notion, etc.). L'investissement de 34€/mois se justifie des lors que vous fermez 2 a 3 devis par mois.</p>

<h3>Vous demarrez votre activite avec un budget nul</h3>
<p>Deux solutions gratuite s'offrent a vous : <strong>Tiime</strong> pour la facturation pure (devis et factures conformes sans abonnement) et <strong><a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F">Finom</a></strong> pour combiner compte pro et facturation sans frais fixes. Les deux sont suffisants pour les 6 premiers mois d'activite.</p>

<h2>La facturation électronique obligatoire en 2026 : ce que ça change pour vous</h2>
<p>Depuis le 1er septembre 2026, toutes les entreprises françaises assujetties à la TVA doivent être capables de <strong>recevoir</strong> des factures électroniques via une plateforme agréée (PDP ou OD). Voici le calendrier d'obligation d'<strong>émission</strong> :</p>
<ul>
<li><strong>1er septembre 2026 :</strong> grandes entreprises et ETI</li>
<li><strong>1er septembre 2027 :</strong> PME et microentreprises</li>
<li><strong>1er septembre 2028 :</strong> TPE et micro-entrepreneurs</li>
</ul>
<p>Concrètement : si vous facturez une entreprise assujettie à la TVA, votre facture devra passer par une plateforme certifiée. Les outils déjà certifiés ou en cours de certification dans notre comparatif : Tiime (certifié), Pennylane (certifié), Indy (en cours). Pensez à vérifier le statut de votre outil sur le site de la DGFiP avant l'échéance 2027.</p>

<h2>FAQ : toutes vos questions sur les logiciels de facturation freelance</h2>

<p><strong>Un logiciel de facturation est-il légalement obligatoire pour un freelance ?</strong><br/>Non, aucune loi n'impose un logiciel. Mais les obligations légales (mentions obligatoires, numérotation chronologique, archivage 10 ans, e-facturation à partir de 2027) rendent un outil dédié quasi indispensable dès la deuxième ou troisième facture.</p>

<p><strong>Peut-on déduire le coût d'un logiciel de facturation ?</strong><br/>Oui. En régime réel (SASU, EURL, EI au réel), l'abonnement est une charge déductible du bénéfice imposable. En micro-entreprise, l'abattement forfaitaire couvre théoriquement vos charges, mais le temps économisé justifie l'investissement indépendamment de la déductibilité.</p>

<p><strong>Quelle est la différence entre un logiciel de facturation et un logiciel de comptabilité ?</strong><br/>Un logiciel de facturation gère les devis, factures, suivi des paiements et relances. Un logiciel de comptabilité va plus loin : bilan, compte de résultat, liasses fiscales, FEC. Freebe et Pennylane couvrent les deux. Indy couvre la comptabilité de base pour micro-entreprises. Tiime se concentre sur la facturation.</p>

<p><strong>Peut-on changer de logiciel facilement ?</strong><br/>Oui, à condition d'exporter vos données (CSV ou FEC) avant de résilier. Tous les outils de ce comparatif proposent un export de données. Pensez à vérifier que la numérotation de vos factures reste cohérente lors de la migration.</p>

<p><strong>Est-ce qu'un logiciel gratuit peut suffire ?</strong><br/>Pour une activité très débutante (moins de 5 factures par mois, pas de synchronisation bancaire nécessaire), Tiime en version gratuite suffit. Dès que vous avez besoin des alertes de seuil TVA ou de la synchronisation bancaire automatique, un outil payant devient indispensable.</p>

<p><strong>Comment bien préparer sa déclaration de CA URSSAF avec un logiciel de facturation ?</strong><br/>Les outils comme Indy calculent automatiquement le CA encaissé sur la période à déclarer (mensuelle ou trimestrielle) et affichent directement le montant à reporter sur autoentrepreneur.urssaf.fr. Vous n'avez plus à additionner vos encaissements à la main.</p>

<p><strong>Quid de la e-facturation pour les micro-entrepreneurs ?</strong><br/>L'obligation d'emission de factures electroniques pour les micro-entrepreneurs s'applique a partir de septembre 2028. En attendant, prenez de l'avance en choisissant un outil deja certifie (Tiime, Pennylane) ou en cours de certification (Indy, Freebe). La transition sera ainsi transparente et ne necessitera pas de migration en urgence.</p>

<p><strong>Vaut-il mieux un logiciel de facturation ou un logiciel de gestion complet ?</strong><br/>Tout depend de votre activite. Un micro-entrepreneur avec 5 a 10 factures par mois n'a pas besoin d'un ERP : Indy ou Tiime suffisent. Un freelance en SASU avec plusieurs clients et un expert-comptable beneficiera d'un outil comme Freebe ou Pennylane qui fait le pont entre facturation et comptabilite. Un independant qui gere aussi son pipeline commercial (devis, relances, suivi prospects) aura interet a regarder Axonaut, qui combine CRM et facturation dans une interface unique.</p>

<p><strong>Est-il possible d'utiliser un logiciel de facturation sans compte bancaire pro ?</strong><br/>Oui, tous les logiciels de facturation purs (Freebe, Tiime, Axonaut) fonctionnent independamment de votre banque. La synchronisation bancaire se fait par Open Banking en ajoutant votre banque existante. Seuls Shine et Finom lient la facturation a leur propre compte bancaire. Si vous avez deja un compte pro chez une banque classique (BNP, Societe Generale, CIC), Indy ou Freebe s'y connectent sans probleme.</p>

<p><strong>Comment choisir entre Shine et Finom pour un compte pro avec facturation ?</strong><br/>Choisissez Shine si vous avez besoin d'un IBAN francais (FR), d'un support francophone reactive et d'une integration avec les declarations URSSAF pour les micro-entrepreneurs. Choisissez Finom si vous demarrez avec un budget nul (compte gratuit), si vous avez des clients dans plusieurs pays europeens, ou si vous souhaitez beneficier du cashback sur vos depenses professionnelles.</p>

<p><strong>Peut-on utiliser plusieurs logiciels de facturation en parallele ?</strong><br/>Techniquement oui, mais c'est deconseille. La numerotation des factures doit etre unique et chronologique : deux outils distincts risquent de creer des doublons ou des ruptures dans la sequence. Si vous changez d'outil, exportez d'abord votre FEC ou votre CSV, archivez vos anciennes factures, et recommencez une sequence dans le nouvel outil avec une logique de nommage distincte (ex : 2024-xxx dans l'ancien outil, 2026-xxx dans le nouveau).</p>

<p><strong>Les logiciels de facturation sont-ils compatibles avec le portage salarial ?</strong><br/>En portage salarial, c'est la societe porteuse qui emet les factures a votre place. Vous n'avez donc pas besoin d'un logiciel de facturation pour l'activite portee. En revanche, si vous combinez portage salarial et activite independante en parallele (SASU ou micro-entreprise), un outil comme Freebe ou Indy vous permettra de gerer cette seconde activite facilement.</p>

<p>Consultez notre <a href="/comparatif">comparatif detaille avec tableau de fonctionnalites</a> pour comparer tous les criteres en un coup d'oeil, ou nos avis detailles sur <a href="/blog/pennylane-avis-test-complet">Pennylane</a>, <a href="/blog/indy-avis-test-complet">Indy</a>, <a href="/blog/freebe-avis-test-complet">Freebe</a>, <a href="/blog/tiime-avis-test-complet">Tiime</a>, <a href="/blog/axonaut-avis-test-complet">Axonaut</a>, <a href="/blog/shine-avis-test-complet">Shine</a> et <a href="/blog/finom-avis-test-complet">Finom</a>.</p>
    `.trim(),
  },
  {
    slug: 'auto-entrepreneur-logiciel-gestion-2026',
    title: 'Auto-entrepreneur : quel logiciel de gestion choisir en 2026 ?',
    excerpt: 'Déclaration de CA, facturation, suivi des dépenses : les outils qui simplifient vraiment la vie des auto-entrepreneurs.',
    date: '2026-11-10',
    readTime: 6,
    category: 'Guides',
    keywords: ['logiciel gestion auto-entrepreneur', 'application auto-entrepreneur', 'gérer micro-entreprise'],
    image: '/blog/auto-entrepreneur-logiciel-gestion-2026.svg',
    content: `
<p>En 2026, plus de 2 millions d'auto-entrepreneurs exercent en France. Et si le régime micro est réputé simple, la gestion administrative quotidienne peut vite devenir un casse-tête : facturation, déclaration de chiffre d'affaires, suivi des dépenses, archivage des justificatifs... Un bon logiciel de gestion peut vous économiser plusieurs heures chaque mois. Mais lequel choisir ?</p>

<h2>Les obligations spécifiques de l'auto-entrepreneur</h2>
<p>Avant de choisir un outil, rappelons les obligations auxquelles vous êtes soumis en tant qu'auto-entrepreneur :</p>
<ul>
<li><strong>Émettre des factures conformes</strong> : mentions obligatoires (numéro SIRET, numéro de facture, date, description de la prestation, montant HT et TVA si applicable)</li>
<li><strong>Déclarer votre CA mensuellement ou trimestriellement</strong> sur le site de l'URSSAF</li>
<li><strong>Tenir un livre de recettes</strong> chronologique de toutes les encaissements</li>
<li><strong>Conserver vos justificatifs</strong> pendant 10 ans (factures d'achat, notes de frais)</li>
<li><strong>Surveiller vos seuils de TVA</strong> : 37 500 € pour les prestations de services, 85 000 € pour les activités commerciales</li>
</ul>
<p>Un bon logiciel de gestion automatise la plupart de ces tâches et vous évite les erreurs qui peuvent coûter cher lors d'un contrôle URSSAF.</p>

<h2>Les critères essentiels pour bien choisir</h2>
<p>Tous les logiciels de gestion ne se valent pas, et certains sont clairement surdimensionnés pour le régime micro-entrepreneur. Voici les critères à prioriser :</p>

<h3>1. La facturation légale simplifiée</h3>
<p>L'outil doit générer automatiquement des factures conformes à la législation française : numérotation chronologique, mentions obligatoires, et pour les auto-entrepreneurs non soumis à la TVA, la mention "TVA non applicable, article 293 B du CGI".</p>

<h3>2. L'alerte de seuil de TVA</h3>
<p>Dépasser le seuil de franchise en base de TVA peut avoir des conséquences importantes. Un bon logiciel vous prévient en temps réel lorsque vous approchez de la limite, pour éviter les mauvaises surprises en fin d'année.</p>

<h3>3. La synchronisation bancaire</h3>
<p>La connexion automatique à votre compte bancaire permet de récupérer vos transactions et d'identifier automatiquement vos encaissements. C'est un gain de temps considérable pour tenir votre livre de recettes à jour.</p>

<h3>4. Les exports pour l'URSSAF et les impôts</h3>
<p>Idéalement, le logiciel doit vous permettre d'exporter un récapitulatif de vos revenus par période (mensuelle ou trimestrielle) pour faciliter votre déclaration URSSAF et votre déclaration de revenus annuelle.</p>

<h3>5. Le rapport qualité/prix</h3>
<p>En tant qu'auto-entrepreneur, vos charges doivent rester maîtrisées. Des outils à 5-15€/mois sont largement suffisants pour couvrir vos besoins.</p>

<h2>Comparatif des meilleurs logiciels en 2026</h2>

<h3>Indy : le meilleur rapport qualité/prix</h3>
<p>Indy s'est imposé comme la référence pour les auto-entrepreneurs et micro-entrepreneurs. Son atout principal : une synchronisation bancaire automatique qui catégorise vos dépenses et recettes, et génère automatiquement vos récapitulatifs de déclaration.</p>
<ul>
<li><strong>Prix</strong> : à partir de 7€/mois (formule Solo)</li>
<li><strong>Points forts</strong> : synchronisation bancaire, alertes TVA, interface ultra-intuitive, support client réactif</li>
<li><strong>Idéal pour</strong> : les auto-entrepreneurs qui veulent gagner du temps sans se ruiner</li>
</ul>

<h3>Tiime : pour les créatifs et artisans</h3>
<p>Tiime propose une expérience mobile-first très réussie, idéale pour les indépendants qui travaillent souvent sur le terrain. L'application permet de créer et envoyer des factures en quelques secondes depuis son smartphone, et de photographier ses justificatifs directement.</p>
<ul>
<li><strong>Prix</strong> : gratuit en version de base, plans payants à partir de 11€/mois</li>
<li><strong>Points forts</strong> : app mobile excellente, création de factures rapide, devis et factures personnalisables</li>
<li><strong>Idéal pour</strong> : les artisans, photographes, graphistes et prestataires de services en déplacement</li>
</ul>

<h3>Freebe : la solution tout-en-un pour freelances</h3>
<p>Freebe va un peu plus loin que la simple facturation : il intègre également le suivi de projet, la signature électronique de devis et contrats, et un tableau de bord complet de votre activité. C'est la solution idéale si vous jongler avec plusieurs projets simultanément.</p>
<ul>
<li><strong>Prix</strong> : à partir de 9,99€/mois</li>
<li><strong>Points forts</strong> : gestion de projets intégrée, signature électronique, portail client, suivi du temps</li>
<li><strong>Idéal pour</strong> : les freelances avec plusieurs clients simultanés qui veulent un outil tout-en-un</li>
</ul>

<h3>Shine : la néobanque avec outils de gestion intégrés</h3>
<p>Shine combine un compte bancaire professionnel et des outils de facturation dans une seule application. Si vous cherchez à simplifier au maximum votre setup (un seul abonnement, un seul outil), c'est une option très sérieuse.</p>
<ul>
<li><strong>Prix</strong> : à partir de 7,90€/mois (compte bancaire inclus)</li>
<li><strong>Points forts</strong> : compte bancaire professionnel intégré, carte Visa, facturation, suivi des dépenses</li>
<li><strong>Idéal pour</strong> : ceux qui veulent ouvrir un compte pro et gérer leur facturation avec un seul outil</li>
</ul>

<h2>Quelle solution choisir selon votre profil ?</h2>

<p><strong>Vous démarrez et voulez un outil simple et abordable ?</strong> → <strong>Indy</strong> à 7€/mois : synchronisation bancaire, alertes TVA, et déclarations facilitées. Le meilleur rapport qualité/prix.</p>

<p><strong>Vous êtes souvent en déplacement et travaillez depuis votre téléphone ?</strong> → <strong>Tiime</strong> avec son excellente application mobile. La version gratuite suffit pour débuter.</p>

<p><strong>Vous gérez plusieurs projets avec plusieurs clients ?</strong> → <strong>Freebe</strong> pour son suivi de projet intégré et sa signature électronique.</p>

<p><strong>Vous voulez ouvrir un compte bancaire professionnel en même temps ?</strong> → <strong>Shine</strong> pour tout centraliser en un seul endroit.</p>

<h2>Notre verdict</h2>
<p>Pour la grande majorité des auto-entrepreneurs, <strong>Indy</strong> reste le choix numéro 1 en 2026. La synchronisation bancaire automatique, les alertes de dépassement de seuil TVA, et l'export des données pour l'URSSAF font gagner plusieurs heures par mois. À 7€/mois, le retour sur investissement est immédiat dès la première heure de temps économisée.</p>

<p>Si vous avez un profil plus spécifique (artisan en déplacement, freelance multi-projets, besoin d'un compte pro), Tiime, Freebe ou Shine méritent clairement votre attention.</p>

<p>Découvrez notre <a href="/comparatif">comparatif complet des logiciels de facturation</a> pour indépendants, ou nos <a href="/blog/indy-avis-test-complet">avis détaillés</a> sur chaque solution.</p>
`.trim(),
  },
  {
    slug: 'freebe-avis-test-complet',
    title: 'Freebe avis 2026 : test complet du logiciel de facturation pour freelances',
    excerpt: 'On a utilise Freebe pendant 3 mois. Notre avis honnete sur les fonctionnalites, le prix, les limites et pour qui ca vaut vraiment le coup.',
    date: '2026-10-14',
    readTime: 12,
    category: 'Avis logiciels',
    keywords: ['freebe avis', 'freebe test', 'freebe freelance', 'freebe tarif', 'freebe avis 2026', 'freebe vs pennylane'],
    image: '/blog/freebe-avis-test-complet.svg',
    metaDescription: 'Freebe avis 2026 : test complet apres 3 mois d\'utilisation. Tarifs, fonctionnalites, limites et comparaison avec Pennylane et Indy. Notre verdict honnete.',
    content: `
<h2>Freebe en bref : notre verdict 2026</h2>
<div style="background:#f0fdf4;border-left:4px solid #22c55e;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,5/5</p>
  <p style="margin:0.5rem 0 0;color:#15803d;">Recommande pour les freelances en SASU/EURL qui veulent un outil pense pour eux, avec un excellent rapport qualite-prix.</p>
</div>

<h2>Presentation de Freebe</h2>
<p>Freebe est un logiciel de gestion pour freelances francais, fonde en 2016 par des freelances pour des freelances. Il s'est impose comme la reference pour les consultants, developpeurs, designers et creatifs qui ont opte pour une SASU ou EURL. Aujourd'hui, plus de 60 000 freelances l'utilisent au quotidien, ce qui en fait l'un des acteurs les plus importants du marche hexagonal.</p>
<p>Ce qui distingue Freebe de la concurrence : il est entierement concu pour les specificites du freelancing francais (TVA sur les debits, suivi des TJM, gestion portefeuille clients multi-projets). Ce n'est pas un logiciel de PME auquel on a ajoute un mode freelance -- c'est l'inverse.</p>

<h2>Tarifs Freebe 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif mensuel</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Ce qui est inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Facturation</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">9,90 EUR</td>
      <td style="padding:9px 14px;">Devis, factures, avoirs, signatures electroniques</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Gestion</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">16,90 EUR</td>
      <td style="padding:9px 14px;">+ Time-tracking, gestion clients/projets, suivi TJM</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Comptabilite</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">24,90 EUR</td>
      <td style="padding:9px 14px;">+ Synchro bancaire, suivi tresorerie, export EC, charges</td>
    </tr>
  </tbody>
</table>
</div>
<p>Essai gratuit 30 jours, sans carte bancaire. Facturation annuelle possible avec 2 mois offerts.</p>

<h2>Les fonctionnalites cles</h2>
<h3>Facturation et devis</h3>
<p>Creation de factures et devis en quelques clics, avec toutes les mentions legales obligatoires. Numerotation automatique, duplication des documents recurrents, envoi par email en un clic. Le tout avec un design professionnel personnalisable -- et les templates Freebe sont franchement jolis, nettement au-dessus de la moyenne du marche.</p>
<p>Point fort notable : les <strong>signatures electroniques</strong> sont integrees nativement des le plan Facturation. Chez Pennylane ou Indy, c'est soit absent, soit en option payante.</p>

<h3>Suivi de temps et projets</h3>
<p>Le timer integre (plan Gestion) permet de suivre le temps passe par projet et par client. Freebe calcule automatiquement votre TJM reel vs TJM cible -- un indicateur clef pour les freelances qui veulent piloter leur rentabilite. Vous pouvez tracker le temps depuis l'app mobile iOS/Android, puis transformer les sessions en ligne de facture en un clic.</p>

<h3>Gestion du portefeuille clients</h3>
<p>Chaque client a sa fiche avec l'historique complet : devis, factures, contacts, notes, suivi des creances. Le tableau de bord affiche le CA par client, ce qui permet d'identifier rapidement les clients les plus rentables ou les plus risques (retards de paiement, etc.).</p>

<h3>Comptabilite simplifiee</h3>
<p>Freebe n'est pas un logiciel de comptabilite complet (il ne remplace pas un outil comme Pennylane ou Indy pour la comptabilite avancee), mais il couvre l'essentiel pour un freelance : suivi des revenus et depenses, categorisation automatique via synchronisation bancaire (200+ etablissements), export pour l'expert-comptable. Si vous avez un EC, Freebe lui donnera exactement ce dont il a besoin.</p>

<h2>Ce qu'on a aime (et moins aime) apres 3 mois</h2>
<h3>Les points forts</h3>
<ul>
<li><strong>Interface la plus intuitive du marche</strong> : on cree une facture en moins de 2 minutes la premiere fois</li>
<li><strong>Time-tracking natif et bien integre</strong> : pas besoin de Toggl ou Harvest en plus</li>
<li><strong>Signatures electroniques incluses</strong> : valeur ajoutee reelle par rapport aux concurrents</li>
<li><strong>App mobile excellente</strong> : notee 4,7/5 sur l'App Store, utilisable en deplacement</li>
<li><strong>Support client reactif</strong> : reponse en moins de 24h par chat</li>
<li><strong>Pense pour les SASU/EURL</strong> : toutes les specificites du freelancing FR sont gerees</li>
</ul>
<h3>Les points faibles</h3>
<ul>
<li><strong>Pas de declaration TVA automatisee</strong> : contrairement a Pennylane ou Indy, Freebe ne calcule pas ni ne soumet votre TVA -- il faut le faire manuellement ou via EC</li>
<li><strong>Pas de collaboration EC avancee</strong> : votre expert-comptable ne peut pas acceder directement pour valider les ecritures en temps reel (contrairement a Pennylane)</li>
<li><strong>Pas de synchro bancaire en temps reel</strong> : la synchro est quotidienne, pas instantanee</li>
<li><strong>Multi-users limite</strong> : Freebe est pense pour les solos ; si vous avez 2+ collaborateurs, Axonaut ou Pennylane Business sont plus adaptes</li>
</ul>

<h2>Pour qui Freebe est-il ideal ?</h2>
<ul>
<li>Freelance en <strong>SASU ou EURL</strong> qui facturation en nom de sa societe</li>
<li>Profil qui veut un <strong>outil simple et beau</strong>, sans courbe d'apprentissage</li>
<li>Freelance qui <strong>facture au temps passe</strong> et a besoin du time-tracking</li>
<li>Profil avec un <strong>expert-comptable externe</strong> (Freebe ne remplace pas l'EC)</li>
</ul>
<p>Freebe est <strong>moins adapte</strong> si vous voulez gerer votre comptabilite entierement en autonomie (allez plutot vers Indy ou Pennylane), ou si votre equipe depasse 3 personnes.</p>

<h2>Freebe vs la concurrence en un tableau</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Freebe</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#4f46e5;">Indy</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Prix min.</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">9,90 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">29 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">29 EUR/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Declaration TVA auto</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#4f46e5;font-weight:600;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:8px 12px;text-align:center;">Basique</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Avancee</td>
      <td style="padding:8px 12px;text-align:center;">Bonne</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Signatures elec.</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (inclus)</td>
      <td style="padding:8px 12px;text-align:center;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">Freelances SASU/EURL</td>
      <td style="padding:8px 12px;text-align:center;">SASU, TPE avec EC</td>
      <td style="padding:8px 12px;text-align:center;">AE, solo compta auto</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Freebe 2026</h2>
<p><strong>Freebe est-il compatible avec la facturation electronique obligatoire 2026 ?</strong> Oui, Freebe s'est mis en conformite avec les nouvelles obligations de facturation electronique B2B. La plateforme emet des factures au format Factur-X et est raccordee aux plateformes de dematerialisation. Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a> pour les details.</p>
<p><strong>Peut-on utiliser Freebe si on est auto-entrepreneur ?</strong> Oui, mais Freebe est davantage pense pour les SASU/EURL. Si vous etes AE, Tiime AE (gratuit) ou Indy AE peuvent etre plus adaptes. Freebe reste excellent si vous avez des besoins avances (time-tracking, devis signes, portefeuille clients).</p>
<p><strong>Freebe remplace-t-il un expert-comptable ?</strong> Non. Freebe vous aide a gerer votre facturation et votre tresorerie au quotidien, mais il ne se substitue pas a un EC pour votre bilan, votre liasse fiscale ou vos declarations fiscales complexes. Il est en revanche concu pour faciliter le travail avec votre EC (export FEC, etc.).</p>
<p><strong>Y a-t-il une application mobile Freebe ?</strong> Oui, disponible sur iOS et Android, notee 4,7/5. Vous pouvez creer des factures, tracker votre temps et consulter votre tableau de bord depuis votre smartphone.</p>

<p>Testez Freebe gratuitement pendant 30 jours via notre <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">lien affilié</a>. Sans engagement, sans carte bancaire.</p>
<p>Pour comparer Freebe à Tiime, voir le <a href="/comparatif/freebe-vs-tiime">comparatif Freebe contre Tiime</a>.</p>
    `.trim(),
  },
  {
    slug: 'mentions-obligatoires-facture-france',
    title: 'Mentions obligatoires sur une facture en France : guide 2026',
    excerpt: 'Numéro SIREN, TVA, délais de paiement... La liste complète des mentions légales à ne pas oublier sur vos factures.',
    date: '2026-10-17',
    readTime: 7,
    category: 'Guides',
    keywords: ['mentions obligatoires facture', 'facture légale france', 'mentions facture freelance'],
    image: '/blog/mentions-obligatoires-facture-france.svg',
    content: `
<h2>Pourquoi les mentions obligatoires sont importantes</h2>
<p>Une facture incomplète peut être contestée par votre client, refusée par l'administration fiscale, ou entraîner des pénalités lors d'un contrôle. La loi française est précise sur ce point : certaines mentions sont impérativement requises.</p>

<h2>Les mentions obligatoires pour tous les professionnels</h2>
<ul>
<li><strong>Date d'émission</strong> de la facture</li>
<li><strong>Numéro unique</strong> chronologique (ex : 2026-001, 2026-002...)</li>
<li><strong>Identité du vendeur</strong> : nom/dénomination, adresse, SIRET, forme juridique</li>
<li><strong>Identité de l'acheteur</strong> : nom/raison sociale, adresse</li>
<li><strong>Désignation des produits/services</strong> avec quantité et prix unitaire HT</li>
<li><strong>Taux de TVA applicable</strong> (ou mention "TVA non applicable, article 293 B du CGI" pour les micro-entrepreneurs sous le seuil)</li>
<li><strong>Montant total TTC</strong></li>
<li><strong>Délai et conditions de paiement</strong></li>
<li><strong>Pénalités de retard</strong> : taux et conditions</li>
<li><strong>Indemnité forfaitaire</strong> de recouvrement : 40€ (B2B obligatoire depuis 2013)</li>
</ul>

<h2>Cas particuliers à connaître</h2>
<p>Pour les <strong>micro-entrepreneurs</strong> sous le seuil de TVA : ajouter la mention "TVA non applicable en vertu de l'article 293 B du CGI". Pour les <strong>auto-entrepreneurs en BTP</strong> : mentionner le numéro d'assurance décennale. Pour les <strong>professions libérales réglementées</strong> : ajouter le numéro d'ordre ou d'inscription. Pour un acompte versé avant la fin de la mission, voir notre page sur la <a href="/blog/facture-acompte-auto-entrepreneur">facture d'acompte d'un auto-entrepreneur</a>.</p>

<h2>La solution la plus simple</h2>
<p>Un bon logiciel de facturation intègre toutes ces mentions automatiquement. Avec <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a>, vous n'avez pas à vous en préoccuper : chaque facture générée est légalement conforme.</p>
<p>Un <a href="/outils/modele-facture">modèle de facture gratuit</a> reprend ces mentions, calcule les totaux et s'imprime en PDF.</p>
<p>Pour replacer ces mentions dans l'ensemble de la facturation d'un indépendant (TVA, numérotation, délais de paiement, archivage), voir le <a href="/guide/facturation-freelance-france-guide-complet">guide de la facturation freelance en France</a>.</p>
    `.trim(),
  },
  {
    slug: 'delai-paiement-facture-freelance',
    title: 'Délais de paiement des factures : vos droits en tant que freelance',
    excerpt: 'Quand relancer un client ? Quelles pénalités appliquer ? Tout ce que vous devez savoir sur les délais légaux de paiement.',
    date: '2026-10-20',
    readTime: 5,
    category: 'Guides',
    keywords: ['délai paiement facture', 'retard paiement freelance', 'relance client facture impayée'],
    image: '/blog/delai-paiement-facture-freelance.svg',
    content: `
<h2>Les délais légaux de paiement</h2>
<p>En France, le délai de paiement entre professionnels est encadré par la loi. Par défaut, la date d'échéance est de <strong>30 jours</strong> à compter de la date de réception de la facture. Ce délai peut être négocié contractuellement, mais ne peut pas dépasser <strong>60 jours</strong> à compter de la date d'émission de la facture (article L441-10 du Code de commerce).</p>

<h2>Que faire en cas de retard ?</h2>
<h3>1. Rappel amiable</h3>
<p>Dès le lendemain de l'échéance, envoyez un email de rappel poli. La plupart des retards sont des oublis involontaires.</p>

<h3>2. Mise en demeure</h3>
<p>Après 15 jours sans réponse, envoyez une mise en demeure en recommandé. Mentionnez les pénalités de retard qui s'appliquent.</p>

<h3>3. Pénalités de retard</h3>
<p>Vous êtes en droit d'appliquer des <strong>pénalités de retard</strong> dès le premier jour de retard. Le taux légal minimum est de 3 fois le taux d'intérêt légal (soit environ 7-8% en 2026). Ajoutez l'indemnité forfaitaire de recouvrement de <strong>40€</strong>, obligatoire en B2B.</p>

<h2>Automatiser les relances</h2>
<p>Les logiciels comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> proposent des relances automatiques par email à J+7, J+30... Ce gain de temps est considérable et améliore significativement votre taux de recouvrement.</p>
    `.trim(),
  },
  {
    slug: 'facturation-electronique-2026-guide',
    title: 'Facturation electronique 2026 : tout comprendre sur l obligation',
    excerpt: 'La facturation électronique devient obligatoire en France par étapes entre 2026 et 2028. Calendrier, formats, plateformes, sanctions et logiciels conformes : le guide complet pour ne pas être pris de court.',
    date: '2026-10-27',
    readTime: 10,
    category: 'Guides',
    keywords: ['facturation electronique 2026', 'e-facture obligatoire', 'facture electronique entreprise', 'reforme facturation 2026'],
    image: '/blog/facturation-electronique-2026-guide.svg',
    content: `
<h2>La reforme de la facturation electronique en France : de quoi parle-t-on ?</h2>
<p>La France est en train de vivre une transformation majeure de ses pratiques de facturation B2B. Depuis plusieurs années annoncée et plusieurs fois reportée, la generalisation de la facturation electronique entre entreprises assujetties a la TVA en France est desormais planifiee avec un calendrier ferme. Cette reforme, portee par la loi de finances pour 2020 et precisee par les ordonnances et decrets subsequents, va toucher toutes les entreprises, quelle que soit leur taille.</p>
<p>L'objectif affiche par l'administration fiscale est triple : lutter contre la fraude a la TVA (estimee a plusieurs milliards d'euros par an), reduire les delais de paiement entre entreprises, et simplifier les obligations declaratives en pre-remplissant les declarations de TVA a partir des donnees de facturation.</p>

<h2>Le calendrier de deploiement : etapes et echeances</h2>
<h3>Septembre 2026 : obligation pour les grandes entreprises</h3>
<p>Les grandes entreprises (plus de 5 000 salaries ou chiffre d'affaires superieur a 1,5 milliard d'euros) sont les premieres concernees. A partir du <strong>1er septembre 2026</strong>, elles ont l'obligation :</p>
<ul>
<li>D'emettre leurs factures aux autres assujettis a la TVA en France au format electronique</li>
<li>D'etre capables de recevoir des factures electroniques de leurs fournisseurs</li>
<li>De transmettre les donnees de facturation a l'administration fiscale via une plateforme agree</li>
</ul>

<h3>Janvier 2027 : extension aux entreprises de taille intermediaire</h3>
<p>Les entreprises de taille intermediaire (ETI, entre 250 et 5 000 salaries ou chiffre d'affaires entre 50 millions et 1,5 milliard d'euros) rejoignent le dispositif au <strong>1er janvier 2027</strong>. Elles doivent egalement transmettre leurs donnees de transaction (e-reporting) pour les ventes B2C et les operations avec des entreprises etrangeres.</p>

<h3>Janvier 2028 : generalisation aux PME et TPE</h3>
<p>L'echeance la plus impactante pour le tissu economique francais : au <strong>1er janvier 2028</strong>, toutes les petites et moyennes entreprises (PME) et tres petites entreprises (TPE) assujetties a la TVA en France devront emettre et recevoir des factures electroniques. Cela concerne des millions d'entreprises.</p>
<p>Attention : meme si votre entreprise n'est pas encore dans l'obligation d'emettre, elle doit etre capable de <strong>recevoir</strong> des factures electroniques des le 1er septembre 2026 si elle travaille avec de grandes entreprises.</p>

<h2>Ce qui change concretement : les formats et les donnees</h2>
<h3>Les formats de facture electronique acceptes</h3>
<p>Contrairement a un simple PDF envoye par email (qui n'est pas une facture electronique au sens de la reforme), les formats reconnus sont structures et permettent la lecture automatique des donnees :</p>
<ul>
<li><strong>Factur-X</strong> : format franco-allemand hybride combinant un PDF lisible par l'humain et un fichier XML structure lisible par les machines. C'est le format le plus adapte aux echanges B2B en France.</li>
<li><strong>UBL (Universal Business Language)</strong> : format XML standard international, utilisable en France dans le cadre de la reforme.</li>
<li><strong>CII (Cross Industry Invoice)</strong> : autre format XML base sur les normes UN/CEFACT, egalement accepte.</li>
</ul>
<p>Le choix du format se fera en accord avec vos partenaires commerciaux et votre plateforme de facturation.</p>

<h3>L'e-reporting : les donnees a transmettre</h3>
<p>Au-dela des factures entre assujettis francais, la reforme introduit l'<strong>e-reporting</strong> : l'obligation de transmettre a l'administration des donnees sur les transactions avec des clients non assujettis (particuliers) ou etrangers. Ces donnees permettront le pre-remplissage des declarations de TVA.</p>

<h2>Les plateformes : PPF et PDP</h2>
<h3>Le Portail Public de Facturation (PPF)</h3>
<p>L'administration fiscale a mis en place le <strong>Portail Public de Facturation</strong> (accessible sur chorus-pro.gouv.fr pour les echanges avec le secteur public, et etendu au B2B prive dans le cadre de la reforme). Ce portail gratuit permet :</p>
<ul>
<li>D'emettre et recevoir des factures electroniques</li>
<li>De consulter l'annuaire des entreprises enregistrees</li>
<li>De transmettre les donnees d'e-reporting</li>
</ul>
<p>Le PPF est une option gratuite, mais ses fonctionnalites sont basiques. Les entreprises avec un volume important de factures opteront generalement pour une plateforme privee.</p>

<h3>Les Plateformes de Demateriasation Partenaires (PDP)</h3>
<p>Les <strong>PDP</strong> sont des operateurs prives certifies par l'administration fiscale pour gerer la facturation electronique. Elles offrent des services plus complets que le PPF :</p>
<ul>
<li>Integration avec les logiciels de gestion existants (ERP, CRM, logiciels de facturation)</li>
<li>Archivage a valeur probante</li>
<li>Services complementaires (rapprochement, relances, reporting)</li>
<li>Interface utilisateur souvent plus ergonomique</li>
</ul>
<p>Chaque entreprise peut choisir librement sa PDP parmi les operateurs certifies. La liste des PDP agreees est publiee par l'administration fiscale sur impots.gouv.fr.</p>

<h2>Qui est concerne ? Les cas particuliers</h2>
<p>La reforme s'applique aux <strong>transactions B2B entre assujettis a la TVA etablis en France</strong>. Elle ne concerne pas :</p>
<ul>
<li>Les ventes aux particuliers (B2C) : couvertes par l'e-reporting, pas l'e-invoicing</li>
<li>Les transactions avec des entreprises etrangeres : couvertes par l'e-reporting</li>
<li>Les auto-entrepreneurs en franchise de TVA (article 293 B du CGI) : exoneres de l'obligation d'emettre, mais devront recevoir</li>
<li>Les associations non assujetties a la TVA</li>
<li>Les operations immobilieres et financieres exonerees</li>
</ul>

<h2>Les sanctions en cas de non-conformite</h2>
<p>Le non-respect des obligations de facturation electronique expose a des <strong>amendes administratives</strong> :</p>
<ul>
<li><strong>15 euros par facture</strong> non emise en format electronique, dans la limite de 15 000 euros par annee civile</li>
<li><strong>250 euros par transmission</strong> manquante de donnees e-reporting, dans la limite de 15 000 euros par annee civile</li>
</ul>
<p>Ces sanctions s'appliquent apres un delai de mise en conformite et ne sont pas automatiques au premier manquement. L'administration a annonce une periode de tolerance pour les premiums mois de chaque vague, mais il est imprudent de compter dessus.</p>

<h2>Comment se preparer des maintenant</h2>
<h3>Etape 1 : diagnostiquer votre situation</h3>
<p>Determinez dans quelle vague vous tombez en fonction de la taille de votre entreprise. Si vous etes une PME ou TPE, vous avez jusqu'a janvier 2028, mais la preparation prend du temps.</p>

<h3>Etape 2 : auditer vos flux de facturation actuels</h3>
<p>Identifiez combien de factures vous emettez et recevez chaque mois, avec quels clients et fournisseurs, et quels logiciels vous utilisez actuellement. Cette analyse determine le niveau d'investissement necessaire.</p>

<h3>Etape 3 : choisir votre plateforme</h3>
<p>Pour les TPE et PME avec peu de factures, le PPF peut suffire. Pour les entreprises avec un volume significant ou une integration avec un ERP, une PDP est recommandee. Consultez votre expert-comptable ou un conseil specialise.</p>

<h3>Etape 4 : mettre a jour ou changer de logiciel</h3>
<p>Verifiez que votre logiciel de facturation actuel sera conforme a la reforme. La plupart des editeurs majeurs ont annonce leurs feuilles de route de conformite.</p>

<h2>Quels logiciels sont deja conformes ou en cours de certification</h2>
<p>Plusieurs editeurs de logiciels de facturation ont pris de l'avance sur la reforme :</p>
<ul>
<li><strong>Freebe</strong> : a annonce sa conformite Factur-X et son integration avec les PDP pour les freelances et TPE. <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Tester Freebe</a></li>
<li><strong>Pennylane</strong> : l'un des premiers a avoir integre la gestion de la facturation electronique dans son offre, avec une forte orientation vers les PME et leurs experts-comptables. <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Tester Pennylane</a></li>
<li><strong>Sellsy</strong> : solution complete pour les PME, avec une PDP integree dans ses plans avances.</li>
<li><strong>Sage</strong>, <strong>EBP</strong>, <strong>Cegid</strong> : les editeurs historiques sont tous en cours de mise en conformite.</li>
</ul>
<p>Avant de choisir ou de renouveler un logiciel, verifiez explicitement la conformite a la reforme de facturation electronique dans la feuille de route de l'editeur.</p>

<h2>Questions frequentes sur la facturation electronique 2026</h2>
<h3>Un PDF envoye par email est-il une facture electronique ?</h3>
<p>Non. Au sens de la reforme, une facture electronique doit etre dans un format structure (Factur-X, UBL ou CII) contenant des donnees lisibles automatiquement. Un simple PDF n'est pas reconnu comme facture electronique, meme s'il est envoye par email.</p>

<h3>Les auto-entrepreneurs sont-ils concernes ?</h3>
<p>Les auto-entrepreneurs en franchise de TVA ne sont pas dans l'obligation d'emettre des factures electroniques. Mais s'ils travaillent avec des grandes entreprises, ils devront etre capables de recevoir des factures electroniques a partir de septembre 2026.</p>

<h3>Combien ca coute de se mettre en conformite ?</h3>
<p>Le cout depend du volume de factures et des solutions choisies. Le PPF est gratuit. Les PDP et logiciels conformes ont un cout variable selon les fonctionnalites. Pour une TPE avec peu de factures, le surcoût peut etre nul ou tres limite si le logiciel actuel se met a jour.</p>

<p>Consultez notre <a href="/comparatif">comparatif des logiciels de facturation</a> pour identifier la solution la mieux adaptee a votre situation.</p>
    `.trim(),
  },
  {
    slug: 'meilleur-logiciel-facturation-freelance',
    title: 'Meilleur logiciel de facturation freelance 2026 : comparatif et avis',
    excerpt: 'Freebe, Indy, Pennylane, Tiime, Sellsy, Finom : comparatif exhaustif des 6 meilleurs logiciels de facturation pour freelances et independants en France. Avis, prix, fonctionnalites et verdict par profil.',
    date: '2026-10-30',
    readTime: 14,
    category: 'Comparatifs',
    keywords: ['meilleur logiciel facturation freelance', 'logiciel facturation independant', 'comparatif logiciel facturation', 'outil facturation freelance france'],
    image: '/blog/meilleur-logiciel-facturation-freelance.svg',
    content: `
<h2>Comment choisir son logiciel de facturation quand on est freelance</h2>
<p>En 2026, le marche des logiciels de facturation pour independants est plus fourni que jamais. Chaque editeur promet d'etre "la solution la plus simple", "la plus complete" ou "la moins chere". Pour un freelance qui demarre ou qui cherche a changer d'outil, naviguer dans cette offre peut vite devenir un casse-tete.</p>
<p>Ce comparatif est construit a partir d'une analyse approfondie de 6 solutions majeures sur le marche francais, evaluees sur les criteres qui comptent vraiment pour un independant : la facilite de prise en main, la completude des fonctionnalites de facturation, la synchronisation bancaire, les outils de declaration et de comptabilite, le support, et bien sur le rapport qualite/prix.</p>
<p>Nous avons classe ces logiciels en deux categories : les outils "freelance-native" (concus specifiquement pour les independants) et les solutions plus larges qui s'adressent aussi aux PME. Les besoins d'un micro-entrepreneur ne sont pas les memes que ceux d'une SASU avec 10 clients grands comptes, et le logiciel ideal n'est donc pas le meme.</p>

<h2>Freebe : la reference pour les freelances en societe</h2>
<p>Freebe est ne en 2016 avec une conviction simple : les freelances qui ont cree leur societe (SASU, EURL) meritent un outil aussi puissant que ceux utilises par les PME, mais pense pour leurs usages specifiques. Avec plus de 50 000 utilisateurs actifs, il est aujourd'hui la solution la plus utilisee par les freelances "haut de gamme" en France.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>Facturation et devis</strong> : creation rapide, templates personnalisables, envoi en un clic, suivi des statuts (envoye, vu, paye)</li>
<li><strong>Suivi du temps</strong> : timer integre, suivi par projet et par client, export pour facturation</li>
<li><strong>Notes de frais</strong> : capture de justificatifs par photo, categorisation automatique</li>
<li><strong>Synchronisation bancaire</strong> : connexion a plus de 300 banques, categorisation automatique des transactions</li>
<li><strong>Comptabilite simplifiee</strong> : bilan de tresorerie, suivi des revenus et depenses, export expert-comptable</li>
<li><strong>Relances automatiques</strong> : scenarios de relance personnalisables a J+7, J+30, J+60</li>
<li><strong>Espace client</strong> : portail dedie pour chaque client avec historique des documents</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Freebe Starter</strong> : 9,99 euros/mois (facturation et devis uniquement)</li>
<li><strong>Freebe Pro</strong> : 19,99 euros/mois (facturation + suivi du temps + notes de frais)</li>
<li><strong>Freebe Complet</strong> : 24,99 euros/mois (tout inclus, avec synchronisation bancaire et comptabilite)</li>
<li>Essai gratuit 30 jours sans carte bancaire</li>
</ul>
<h3>Pour qui</h3>
<p>Les freelances en SASU ou EURL avec une activite recurrente, plusieurs clients et des projets de durees variees. Particulierement adapte aux profils qui facturent en regie (a la journee ou a l'heure) et ont besoin de prouver leur temps de travail.</p>
<h3>Note globale : 4,5/5</h3>
<p><strong>Avantages</strong> : interface tres bien con&ccedil;ue, fonctionnalites completes pour les freelances, excellent suivi du temps, synchronisation bancaire fiable, support reactif.<br>
<strong>Inconvenients</strong> : pas de version gratuite, fonctionnalites de comptabilite limitees pour les profils avances, prix plus eleve qu'Indy pour le regime micro.</p>
<p><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Tester Freebe gratuitement pendant 30 jours</a></p>

<h2>Indy : le meilleur rapport qualite/prix pour les micro-entrepreneurs</h2>
<p>Indy (anciennement Georges) est ne du constat que les outils disponibles pour les micro-entrepreneurs etaient soit trop chers, soit trop compliques, soit trop basiques. En quelques annees, il est devenu la solution de reference pour les 200 000+ independants en regime micro.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>Facturation et devis</strong> : creation conforme a la legislation, numerotation automatique, envoi par email</li>
<li><strong>Synchronisation bancaire</strong> : connexion automatique, categorisation intelligente des transactions</li>
<li><strong>Suivi du CA</strong> : tableau de bord en temps reel avec alerte de seuil TVA</li>
<li><strong>Declarations</strong> : rappels de declaration de CA, pre-remplissage des formulaires URSSAF</li>
<li><strong>Archivage</strong> : stockage securise de toutes les factures</li>
<li><strong>Application mobile</strong> : gestion complete depuis smartphone</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Indy Free</strong> : gratuit (facturation limitee, sans synchronisation bancaire)</li>
<li><strong>Indy Solo</strong> : 7 euros/mois (facturation illimitee + synchronisation bancaire basique)</li>
<li><strong>Indy Pro</strong> : 20 euros/mois (tout inclus, multi-comptes bancaires, comptabilite avancee)</li>
</ul>
<h3>Pour qui</h3>
<p>Les auto-entrepreneurs et micro-entrepreneurs, les freelances qui demarrent, les profils avec un volume modere de factures et qui veulent une solution simple et economique.</p>
<h3>Note globale : 4,3/5</h3>
<p><strong>Avantages</strong> : prix tres competitif, prise en main immediate, fonctionnalites specifiques micro-entrepreneur, tres bon support client, application mobile soignee.<br>
<strong>Inconvenients</strong> : insuffisant pour les societes (SASU, EURL), pas de suivi du temps, fonctionnalites de gestion de projet absentes.</p>
<p><a href="https://www.indy.fr/?ae=2183">Tester Indy gratuitement</a></p>

<h2>Pennylane : la vision collaborative avec l'expert-comptable</h2>
<p>Pennylane a ete fonde par des anciens de Qonto et de McKinsey avec une vision differente : plutot que de remplacer l'expert-comptable, faciliter la collaboration entre le freelance et son EC grace a une interface partagee en temps reel.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>Facturation et devis</strong> : documents professionnels, portail client, relances</li>
<li><strong>Comptabilite temps reel</strong> : acces simultane freelance + expert-comptable</li>
<li><strong>Synchronisation bancaire</strong> : multi-banques, rapprochement automatique</li>
<li><strong>TVA</strong> : calcul et preparation des declarations de TVA</li>
<li><strong>Bilan et compte de resultat</strong> : tableaux de bord financiers avances</li>
<li><strong>Integration expert-comptable</strong> : acces direct du cabinet au dossier</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Pennylane Factures</strong> : 19,99 euros/mois (facturation seule)</li>
<li><strong>Pennylane Complet</strong> : 49,99 euros/mois (facturation + comptabilite complete)</li>
<li>Offres avec expert-comptable partenaire disponibles</li>
</ul>
<h3>Pour qui</h3>
<p>Les freelances en societe qui font appel a un expert-comptable et veulent optimiser cette collaboration. Particulierement adapte aux consultants, avocats, medecins, et autres professions avec une comptabilite complexe.</p>
<h3>Note globale : 4,2/5</h3>
<p><strong>Avantages</strong> : meilleure solution pour la collaboration avec un EC, comptabilite tres complete, excellent pour les societes, interface claire.<br>
<strong>Inconvenients</strong> : prix eleve pour un micro-entrepreneur, sur-dimensionne pour les profils simples, pas de suivi du temps integre.</p>
<p><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Tester Pennylane</a></p>

<h2>Tiime : la facturation gratuite pour debuter</h2>
<p>Tiime a fait le pari du freemium : une facturation gratuite, illimitee, pour tous les freelances qui demarrent. Cette approche lui a permis de seduire des centaines de milliers d'utilisateurs, dont une partie convertie vers l'offre payante.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>Facturation illimitee</strong> en version gratuite</li>
<li><strong>Devis</strong> avec conversion en facture en un clic</li>
<li><strong>Gestion des clients</strong> et des contacts</li>
<li><strong>Archivage</strong> des documents</li>
<li><strong>Application mobile</strong> iOS et Android</li>
<li><strong>Relances automatiques</strong> (version payante)</li>
<li><strong>Suivi du temps</strong> (version payante)</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Tiime Free</strong> : gratuit (facturation et devis illimites)</li>
<li><strong>Tiime Premium</strong> : environ 14 euros/mois (relances, suivi du temps, fonctionnalites avancees)</li>
</ul>
<h3>Pour qui</h3>
<p>Les freelances qui demarrent sans budget, ou ceux qui ont un faible volume de factures et n'ont pas besoin de synchronisation bancaire. Aussi un bon outil pour tester le concept avant de passer a une solution plus complete.</p>
<h3>Note globale : 3,8/5</h3>
<p><strong>Avantages</strong> : version gratuite genereuse, prise en main tres facile, facturation illimitee, bonne application mobile.<br>
<strong>Inconvenients</strong> : pas de synchronisation bancaire, fonctionnalites avancees limitees, interface moins soignee que Freebe ou Indy, relances manuelles en version gratuite.</p>
<p><a href="https://c3po.link/QsBurabSNE">Tester Tiime gratuitement</a></p>

<h2>Sellsy : la solution complete pour les freelances ambitieux</h2>
<p>Sellsy est une solution CRM + facturation + tresorerie con&ccedil;ue pour les TPE et PME. Elle s'adresse aux freelances avec une activite structuree, plusieurs collaborateurs ou une forte activite commerciale a piloter.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>CRM integre</strong> : suivi des opportunites, pipeline commercial, historique client</li>
<li><strong>Facturation avancee</strong> : facturation recurrente, abonnements, facturation en plusieurs langues</li>
<li><strong>Tresorerie</strong> : previsions de cash-flow, suivi des paiements</li>
<li><strong>Facturation electronique</strong> : conformite reforme 2026 incluse</li>
<li><strong>Portail client</strong> : espace dedie pour chaque client</li>
<li><strong>Gestion des achats</strong> : commandes fournisseurs, bons de livraison</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Sellsy Facturation</strong> : environ 29 euros/mois (facturation seule)</li>
<li><strong>Sellsy Business</strong> : environ 59 euros/mois (CRM + facturation + tresorerie)</li>
<li>Essai gratuit 15 jours disponible</li>
</ul>
<h3>Pour qui</h3>
<p>Les freelances avec une activite commerciale significative, un portefeuille de prospects a gerer, des abonnements a facturer automatiquement ou plusieurs collaborateurs. Sur-dimensionne pour la plupart des independants solo.</p>
<h3>Note globale : 4,0/5</h3>
<p><strong>Avantages</strong> : CRM tres complet, facturation avancee avec abonnements, conformite e-facture integree, tresorerie predictive.<br>
<strong>Inconvenients</strong> : prix eleve pour un freelance solo, prise en main plus longue, fonctionnalites trop nombreuses pour les profils simples.</p>

<h2>Finom : le compte pro tout-en-un pour les freelances</h2>
<p>Finom est une approche differente : plutot qu'un logiciel de facturation connecte a une banque, c'est un compte bancaire professionnel avec une facturation integree. Cette combinaison simplifie considerablement la reconciliation entre encaissements et factures.</p>
<h3>Fonctionnalites cles</h3>
<ul>
<li><strong>Compte bancaire pro integre</strong> : IBAN europeen, carte Mastercard Business</li>
<li><strong>Facturation integree</strong> : creation et envoi de factures depuis l'interface bancaire</li>
<li><strong>Reconciliation automatique</strong> : chaque paiement est automatiquement associe a la facture correspondante</li>
<li><strong>Cashback</strong> sur les depenses professionnelles</li>
<li><strong>Multi-devises</strong> pour les freelances avec des clients internationaux</li>
<li><strong>Application mobile</strong> tres soignee</li>
</ul>
<h3>Grille tarifaire 2026</h3>
<ul>
<li><strong>Finom Solo</strong> : 0 euro/mois (compte + facturation de base)</li>
<li><strong>Finom Pro</strong> : 14 euros/mois (fonctionnalites avancees + cashback)</li>
<li><strong>Finom Business</strong> : 29 euros/mois (multi-utilisateurs + fonctionnalites premium)</li>
</ul>
<h3>Pour qui</h3>
<p>Les freelances qui cherchent a simplifier leur gestion en reunissant compte bancaire et facturation dans une seule interface. Ideal pour ceux qui ont beaucoup de clients etrangers ou qui veulent limiter le nombre d'outils.</p>
<h3>Note globale : 3,9/5</h3>
<p><strong>Avantages</strong> : combinaison compte bancaire + facturation unique, reconciliation automatique, cashback, version gratuite disponible.<br>
<strong>Inconvenients</strong> : moins de fonctionnalites comptables que Freebe ou Pennylane, necessite de changer de banque pro, moins implante en France que les autres solutions.</p>

<h2>Tableau comparatif des fonctionnalites 2026</h2>
<ul>
<li><strong>Facturation illimitee</strong> : Freebe (paye), Indy (paye), Pennylane (paye), Tiime (gratuit), Sellsy (paye), Finom (gratuit)</li>
<li><strong>Devis</strong> : tous les 6</li>
<li><strong>Synchronisation bancaire</strong> : Freebe, Indy, Pennylane, Sellsy, Finom (natif)</li>
<li><strong>Suivi du temps</strong> : Freebe, Tiime (paye), Sellsy</li>
<li><strong>Relances automatiques</strong> : Freebe, Indy (Pro), Pennylane, Tiime (paye), Sellsy</li>
<li><strong>Notes de frais</strong> : Freebe, Indy, Pennylane, Sellsy</li>
<li><strong>CRM integre</strong> : Sellsy uniquement</li>
<li><strong>Conformite e-facture 2026</strong> : Freebe, Pennylane, Sellsy</li>
<li><strong>Application mobile</strong> : tous les 6</li>
<li><strong>Compte bancaire integre</strong> : Finom uniquement</li>
</ul>

<h2>Notre verdict final par profil</h2>
<h3>Micro-entrepreneur ou auto-entrepreneur</h3>
<p><strong>Choix numero 1 : <a href="https://www.indy.fr/?ae=2183">Indy</a></strong>. Le meilleur rapport qualite/prix du marche pour ce profil. Si budget zero, commencer par Tiime gratuit.</p>

<h3>Freelance en SASU ou EURL, activite de service</h3>
<p><strong>Choix numero 1 : <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a></strong>. La solution la plus complete et la mieux con&ccedil;ue pour ce profil. Le suivi du temps et la gestion de projet justifient le surcoût versus Indy.</p>

<h3>Freelance avec un expert-comptable</h3>
<p><strong>Choix numero 1 : <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></strong>. L'acces partage en temps reel avec votre EC reduit les frais comptables et accelere la cloture annuelle.</p>

<h3>Freelance avec activite commerciale importante</h3>
<p><strong>Choix numero 1 : Sellsy</strong>. Le CRM integre et la gestion des opportunites commerciales font la difference si vous avez un pipeline actif a gerer.</p>

<h3>Freelance avec clients internationaux</h3>
<p><strong>Choix numero 1 : Finom</strong>. La gestion multi-devises et le compte bancaire integre simplifient considerablement la gestion des encaissements en devises etrangeres.</p>

<h3>Freelance qui demarre sans budget</h3>
<p><strong>Choix numero 1 : Tiime (gratuit)</strong>. Puis migrer vers Indy ou Freebe quand l'activite justifie l'investissement.</p>

<h2>FAQ : logiciels de facturation pour freelances</h2>
<h3>Quel est le logiciel de facturation le moins cher pour un freelance ?</h3>
<p>Tiime et Finom proposent tous les deux une version gratuite avec facturation illimitee. Pour la version payante la moins chere avec synchronisation bancaire, Indy a 7 euros par mois est le plus abordable du marche.</p>

<h3>Est-ce qu'un logiciel de facturation remplace un expert-comptable ?</h3>
<p>Non. Un logiciel de facturation automatise la creation de documents et le suivi de tresorerie, mais ne remplace pas l'expertise d'un comptable pour les declarations fiscales complexes, la cloture annuelle, ou la gestion juridique de la societe. Pennylane est con&ccedil;u pour faciliter la collaboration avec un EC, pas le remplacer.</p>

<h3>Puis-je changer de logiciel de facturation sans perdre mes donnees ?</h3>
<p>Oui. La plupart des logiciels permettent d'exporter vos donnees (clients, factures, devis) au format CSV ou PDF. L'import dans le nouveau logiciel varie selon les solutions. Prevoyez une periode de transition et conservez toujours un export complet avant de changer d'outil.</p>

<h3>Un logiciel de facturation gratuit est-il suffisant pour un freelance ?</h3>
<p>Ca depends du volume et de la complexite de votre activite. Si vous avez moins de 10 clients et 20 factures par an, Tiime gratuit peut suffire. Des que vous avez besoin de synchronisation bancaire, de relances automatiques ou de suivi du temps, une version payante devient rapidement rentable.</p>

<h3>Quelle est la difference entre un logiciel de facturation et un logiciel de comptabilite ?</h3>
<p>Un logiciel de facturation cree et gere les devis et factures, suit les paiements et relance les clients en retard. Un logiciel de comptabilite gere le plan comptable, les ecritures, la TVA, le bilan et le compte de resultat. Certains outils (Pennylane, Freebe Complet) combinent les deux, mais la comptabilite complete reste souvent le domaine de l'expert-comptable.</p>

<h3>Les logiciels de facturation sont-ils conformes au RGPD ?</h3>
<p>Les editeurs francais et europeens sont tenus de respecter le RGPD pour la gestion des donnees de leurs utilisateurs et des donnees clients. Verifiez que l'editeur est base dans l'UE ou dispose d'un DPA (Data Processing Agreement) conforme avant de confier vos donnees clients a une solution.</p>

<h3>Comment securiser mes factures en cas de fermeture d'un logiciel ?</h3>
<p>Exportez regulierement (une fois par trimestre au minimum) l'ensemble de vos factures au format PDF et conservez ces archives sur un support independant (disque dur externe, cloud personnel). La loi impose la conservation pendant 10 ans : ne dependez pas uniquement du logiciel pour cela.</p>

<h3>Un logiciel de facturation peut-il envoyer des factures automatiquement ?</h3>
<p>Oui, pour les factures recurrentes (abonnements, honoraires mensuels). Freebe, Sellsy et Pennylane proposent tous la facturation automatique sur une periodicite choisie. Cette fonctionnalite est tres utile pour les freelances avec des clients en retainer mensuel.</p>

<p>Consultez notre <a href="/comparatif">comparatif complet</a> pour voir le tableau de toutes les fonctionnalites en detail, ou accelez a chaque logiciel via nos liens :</p>
<ul>
<li><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe : essai gratuit 30 jours</a></li>
<li><a href="https://www.indy.fr/?ae=2183">Indy : essai gratuit</a></li>
<li><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane : essai gratuit</a></li>
<li><a href="https://c3po.link/QsBurabSNE">Tiime : version gratuite</a></li>
</ul>
<p>Les tarifs de huit logiciels, relevés le 12 novembre 2026 : <a href="/barometre-prix">baromètre des prix des logiciels de facturation</a>.</p>
    `.trim(),
  },
  {
    slug: 'application-facturation-debutant-freelance',
    title: 'Application de facturation pour débutant freelance : laquelle choisir en 2026 ?',
    excerpt: 'Vous débutez en freelance et cherchez une application de facturation simple, pas chère et conforme ? Ce guide répond à vos 10 questions les plus fréquentes avec des recommandations concrètes.',
    date: '2026-11-03',
    readTime: 10,
    category: 'Guides',
    keywords: ['application facturation débutant freelance', 'logiciel facturation freelance débutant', 'quelle application facturation freelance', 'facturation freelance premier client'],
    image: '/blog/application-facturation-debutant-freelance.svg',
    content: `
<h2>Par où commencer quand on se lance en freelance ?</h2>
<p>Votre premier client vous demande une facture. Vous réalisez que vous n'avez aucun outil, aucun template, et vous ne savez même pas quelles mentions mettre dessus. C'est le moment le plus fréquent où les nouveaux freelances cherchent "application facturation débutant". Ce guide répond directement à vos questions, sans jargon.</p>

<h2>Question 1 : ai-je vraiment besoin d'une application de facturation ?</h2>
<p><strong>Réponse courte : oui, dès votre première facture.</strong> Une facture manuscrite ou un document Word fait maison expose à trois risques : mentions obligatoires manquantes (vous êtes en infraction), numérotation incohérente (problème en cas de contrôle), et image non professionnelle (certains clients refusent les factures non issues d'un logiciel). Une application prend 5 minutes à configurer et génère automatiquement des factures conformes.</p>

<h2>Question 2 : quelle application pour un auto-entrepreneur qui démarre ?</h2>
<p><strong>Notre recommandation : Indy ou Tiime selon votre budget.</strong></p>
<ul>
<li><strong>Tiime</strong> : version gratuite disponible, idéale pour tester sans engagement. Factures et devis illimités, archivage automatique. Limite : fonctionnalités basiques, pas de synchronisation bancaire en version gratuite.</li>
<li><strong>Indy</strong> : à partir de 7 euros par mois, avec synchronisation bancaire, alertes de seuil de TVA et rappels de déclaration URSSAF. Recommandé dès que vous avez 3-4 clients récurrents.</li>
</ul>

<h2>Question 3 : et si je suis en SASU ou EURL, pas micro-entrepreneur ?</h2>
<p><strong>Le bon choix est différent.</strong> En société, vous avez besoin d'une comptabilité plus structurée et idéalement d'un lien avec votre expert-comptable. <strong>Freebe</strong> (à partir de 9,99 euros par mois) est conçu spécifiquement pour ce profil : gestion de projets, suivi du temps, notes de frais, export comptable. C'est notre recommandation numéro un pour les freelances en SASU.</p>

<h2>Question 4 : quelles mentions doivent figurer sur ma facture ?</h2>
<p>Voici les mentions obligatoires pour tout freelance en France :</p>
<ul>
<li>Vos coordonnées complètes : nom/prénom ou dénomination sociale, adresse, numéro SIRET</li>
<li>Coordonnées du client : nom et adresse</li>
<li>Date d'émission et numéro unique chronologique (ex : 2026-001)</li>
<li>Description précise de la prestation, quantité et prix unitaire HT</li>
<li>Taux de TVA ou mention "TVA non applicable, art. 293 B du CGI" si vous êtes sous le seuil</li>
<li>Total TTC, date et conditions de paiement</li>
<li>Pénalités de retard et indemnité forfaitaire de recouvrement de 40 euros</li>
</ul>
<p>Une bonne application génère toutes ces mentions automatiquement. Vous n'avez pas à les mémoriser.</p>

<h2>Question 5 : peut-on faire des factures gratuitement ?</h2>
<p>Oui. <strong>Tiime propose une version entièrement gratuite</strong> pour la création de factures et devis. D'autres solutions comme Henrri (racheté par Indy) proposaient aussi du gratuit. Attention cependant : le gratuit a ses limites (pas de synchronisation bancaire, relances manuelles, support limité). Pour un freelance avec 2-3 clients par mois et moins de 10 factures par an, le gratuit suffit. Au-delà, un outil payant à 7-10 euros par mois s'amortit très vite.</p>

<h2>Question 6 : comment numéroter mes factures ?</h2>
<p>La numérotation doit être <strong>chronologique et continue</strong>, sans trous. Le format le plus simple et le plus lisible : <strong>AAAA-NNN</strong> (exemple : 2026-001, 2026-002, 2026-003). Si vous avez plusieurs clients, vous pouvez ajouter un préfixe client : 2026-CLIENT-001. En cas d'annulation d'une facture, vous ne la supprimez pas : vous émettez un avoir avec le même numéro suivi de "AV" (2026-001-AV). Toutes les applications gèrent cette numérotation automatiquement.</p>

<h2>Question 7 : comment gérer la TVA quand on démarre ?</h2>
<p>Si votre chiffre d'affaires est inférieur à 37 500 euros par an (prestations de services), vous bénéficiez de la franchise en base de TVA. Concrètement : vous facturez sans TVA et mentionnez "TVA non applicable, article 293 B du CGI" sur chaque facture. Dès que vous dépassez ce seuil en cours d'année, vous devez facturer la TVA à 20% dès le premier jour du mois suivant. <strong>Indy envoie une alerte automatique quand vous approchez du seuil</strong>, ce qui évite les mauvaises surprises.</p>

<h2>Question 8 : combien de temps faut-il conserver les factures ?</h2>
<p><strong>10 ans à compter de la date d'émission</strong>, selon l'article L123-22 du Code de commerce. Cela vaut pour toutes les factures émises et reçues. Une application cloud s'occupe de cet archivage automatiquement, avec des serveurs sécurisés et des backups réguliers. Si vous gérez vos factures en Excel ou Word, c'est vous qui êtes responsable de la conservation et de la lisibilité des fichiers sur 10 ans.</p>

<h2>Question 9 : que faire si un client ne paie pas ?</h2>
<p>La procédure standard en 3 étapes :</p>
<ul>
<li><strong>J+1 après l'échéance :</strong> email de rappel poli (la plupart des retards sont des oublis)</li>
<li><strong>J+15 sans réponse :</strong> mise en demeure par recommandé avec accusé de réception, avec mention des pénalités de retard applicables</li>
<li><strong>J+30 sans réponse :</strong> injonction de payer via le greffe du tribunal de commerce (procédure simple et peu coûteuse)</li>
</ul>
<p>Freebe et Indy proposent des relances automatiques par email, ce qui sécurise votre trésorerie sans que vous ayez à y penser.</p>

<h2>Question 10 : quelle application pour un freelance qui grandit ?</h2>
<p>Si votre activité se développe (plus de 3 000 euros par mois de CA, plusieurs clients simultanés, sous-traitance), voici la progression logique :</p>
<ul>
<li><strong>Démarrage :</strong> Tiime gratuit ou Indy Solo (7 euros/mois)</li>
<li><strong>Développement :</strong> Indy complet (20 euros/mois) ou Freebe (9,99 à 24,99 euros/mois)</li>
<li><strong>Société (SASU/EURL) :</strong> Freebe ou Pennylane avec expert-comptable partenaire</li>
</ul>
<p>Le changement d'outil au bon moment évite de perdre du temps sur des tâches administratives qui peuvent être automatisées.</p>

<h2>Notre verdict pour les débutants</h2>
<p>Si vous démarrez aujourd'hui en auto-entrepreneur : commencez avec <a href="https://www.indy.fr/?ae=2183">Indy</a> (7 euros/mois), qui couvre tous les besoins essentiels avec une synchronisation bancaire et des alertes utiles. Si vous êtes en SASU ou que vous avez des projets complexes à gérer : <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> est le choix logique. Dans les deux cas, l'essai gratuit de 30 jours vous permet de tester sans engagement.</p>

<p>Consultez aussi notre <a href="/comparatif">comparatif complet</a> pour voir tous les logiciels côte à côte.</p>
    `.trim(),
  },
  {
    slug: 'facturation-urssaf-logiciel',
    title: 'Facturation et URSSAF : comment un logiciel simplifie vos déclarations ?',
    excerpt: 'Cotisations sociales, déclaration de CA, seuils de TVA : le lien entre votre logiciel de facturation et l\'URSSAF n\'est pas automatique, mais les bons outils rendent tout ça invisible.',
    date: '2026-11-06',
    readTime: 8,
    category: 'Guides',
    keywords: ['facturation urssaf logiciel', 'logiciel facturation déclaration urssaf', 'auto-entrepreneur urssaf facturation', 'déclaration ca urssaf logiciel'],
    image: '/blog/facturation-urssaf-logiciel.svg',
    content: `
<h2>URSSAF et facturation : deux mondes séparés mais liés</h2>
<p>Votre logiciel de facturation ne communique pas directement avec l'URSSAF (sauf rares exceptions). Ce sont deux systèmes distincts. Mais un bon logiciel de facturation vous donne exactement les chiffres dont vous avez besoin pour vos déclarations URSSAF, avec les bons totaux au bon moment, et parfois même des rappels automatiques.</p>

<h2>Ce que l'URSSAF exige des auto-entrepreneurs</h2>
<p>En tant qu'auto-entrepreneur, vous devez déclarer votre chiffre d'affaires mensuel ou trimestriel (selon votre choix à l'immatriculation) sur autoentrepreneur.urssaf.fr. Le montant à déclarer correspond au <strong>chiffre d'affaires encaissé</strong> (somme des règlements reçus), et non aux factures émises. C'est un détail crucial que beaucoup de débutants ratent.</p>
<ul>
<li>Déclaration mensuelle : avant le 31 du mois M pour le mois M-1</li>
<li>Déclaration trimestrielle : avant le 30 avril (T1), 31 juillet (T2), 31 octobre (T3), 31 janvier (T4)</li>
<li>En cas de CA nul : vous devez quand même déclarer "0"</li>
<li>Oubli de déclaration : cotisation forfaitaire et pénalités appliquées</li>
</ul>

<h2>Comment un logiciel de facturation aide pour l'URSSAF</h2>
<h3>Suivi des encaissements en temps réel</h3>
<p>La plupart des logiciels distinguent les factures émises et les paiements reçus. <strong>Indy</strong> synchronise votre compte bancaire pour enregistrer automatiquement chaque encaissement dès qu'il apparaît sur votre relevé. Vous voyez en permanence votre CA encaissé par période, ce qui rend la déclaration URSSAF triviale : vous copiez le chiffre depuis le tableau de bord.</p>

<h3>Alertes de déclaration</h3>
<p>Indy envoie des rappels automatiques avant chaque échéance URSSAF. Plus de risque d'oublier une déclaration ou de payer une pénalité pour retard.</p>

<h3>Suivi du seuil de TVA</h3>
<p>Le logiciel affiche en temps réel votre position par rapport aux seuils de franchise en base de TVA (37 500 euros pour les prestations de services en 2026). Une alerte vous prévient quand vous approchez du seuil, vous laissant le temps d'anticiper le passage à la TVA sans être pris au dépourvu.</p>

<h3>Export pour votre expert-comptable</h3>
<p>Si vous avez un expert-comptable (ou si votre activité grandit au point d'en avoir besoin), les logiciels exportent vos données en formats standardisés : FEC (Fichier des Écritures Comptables), CSV, ou format spécifique à votre cabinet. Cela réduit les honoraires comptables et évite les doubles saisies.</p>

<h2>Les limites : ce qu'un logiciel ne fait pas pour vous</h2>
<ul>
<li><strong>Il ne déclare pas à l'URSSAF à votre place :</strong> vous devez toujours vous connecter sur autoentrepreneur.urssaf.fr et saisir votre CA</li>
<li><strong>Il ne calcule pas vos cotisations :</strong> c'est l'URSSAF qui applique les taux selon votre activité (12,3% pour les prestations de services BIC, 21,2% pour les libéraux en CIPAV, etc.)</li>
<li><strong>Il ne remplace pas un expert-comptable :</strong> pour les questions fiscales complexes, TVA déductible, CFE, IS, la consultation d'un professionnel reste nécessaire</li>
</ul>

<h2>Cas pratique : déclaration URSSAF avec Indy</h2>
<p>Voici comment fonctionne concrètement le processus avec Indy :</p>
<ul>
<li>Vous émettez vos factures dans Indy au fur et à mesure</li>
<li>Vos clients paient, les virements arrivent sur votre compte bancaire synchronisé</li>
<li>Indy catégorise automatiquement chaque encaissement comme "recette professionnelle"</li>
<li>En fin de période, le tableau de bord affiche votre CA encaissé sur la période</li>
<li>Vous copiez ce chiffre sur autoentrepreneur.urssaf.fr pour votre déclaration</li>
<li>L'URSSAF calcule vos cotisations et vous envoie l'avis de paiement</li>
</ul>
<p>Temps total pour la déclaration : 5 minutes au lieu de 30 minutes à rechercher vos relevés bancaires et calculer les totaux manuellement.</p>

<h2>Et pour les freelances en société (SASU/EURL) ?</h2>
<p>La situation est différente : vous ne relevez plus de l'URSSAF auto-entrepreneur mais de la DSN (Déclaration Sociale Nominative) si vous vous versez un salaire, ou du régime des indépendants (SSI) si vous êtes gérant non salarié. Dans ce cas :</p>
<ul>
<li><strong>Freebe</strong> ou <strong>Pennylane</strong> sont mieux adaptés que des outils micro-entrepreneur</li>
<li>Un expert-comptable devient généralement indispensable pour la conformité sociale et fiscale</li>
<li>Les déclarations sont plus complexes mais moins fréquentes (annuelles pour beaucoup)</li>
</ul>

<h2>Notre recommandation</h2>
<p>Pour un auto-entrepreneur qui veut simplifier au maximum le lien entre facturation et URSSAF : <a href="https://www.indy.fr/?ae=2183">Indy</a> est le choix le plus adapté. La synchronisation bancaire automatique, les alertes de déclaration et le tableau de bord CA par période sont exactement ce qu'il faut pour ne plus jamais stresser à chaque échéance URSSAF.</p>

<p>Pour comparer toutes les options disponibles, consultez notre <a href="/comparatif">comparatif complet des logiciels de facturation</a>.</p>
    `.trim(),
  },
  {
    slug: 'erreurs-facturation-freelance',
    title: '7 erreurs de facturation que font (presque) tous les freelances',
    excerpt: 'Numérotation incorrecte, TVA oubliée, délais non respectés... Ces erreurs peuvent coûter cher. Découvrez comment les éviter une bonne fois pour toutes.',
    date: '2026-11-09',
    readTime: 9,
    category: 'Guides',
    keywords: ['erreurs facturation freelance', 'erreur facture freelance', 'facture incorrecte freelance', 'problème facturation indépendant'],
    image: '/blog/erreurs-facturation-freelance.svg',
    content: `
<h2>Pourquoi les erreurs de facturation coûtent si cher</h2>
<p>Une erreur sur une facture, c'est rarement anodine. Elle peut entraîner un retard de paiement (le client demande une facture rectificative), un risque fiscal (mention obligatoire absente, numérotation non conforme), ou une perte sèche (TVA non réclamée, pénalités non appliquées). Voici les 7 erreurs les plus courantes, et comment les éviter définitivement.</p>

<h2>Erreur n°1 : oublier des mentions obligatoires</h2>
<p>C'est l'erreur numéro un chez les débutants. Une facture sans le numéro SIRET, sans mention TVA ou sans indemnité forfaitaire de recouvrement de 40 euros est juridiquement incomplète. Les conséquences : un client professionnel peut la refuser, et l'administration fiscale peut la rejeter lors d'un contrôle.</p>
<p><strong>La solution :</strong> utiliser un logiciel qui génère toutes les mentions obligatoires automatiquement. Vous ne pouvez plus rien oublier, même sans les connaître par coeur. <a href="https://www.indy.fr/?ae=2183">Indy</a> et <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> intègrent tous les champs légaux obligatoires.</p>

<h2>Erreur n°2 : une numérotation non chronologique</h2>
<p>Beaucoup de freelances commencent à numéroter leurs factures au hasard (FACT-001, puis FACT-003 après une annulation, puis FACT-015 parce que ça sonne bien). La loi est claire : la numérotation doit être <strong>chronologique et continue, sans trous</strong>. Un trou dans la numérotation est un signal d'alarme pour un contrôleur fiscal.</p>
<p><strong>La solution :</strong> laisser le logiciel gérer la numérotation automatiquement. Ne jamais supprimer une facture : en cas d'erreur, émettre un avoir (FA-2026-001-AV) et une nouvelle facture corrective.</p>

<h2>Erreur n°3 : facturer en HT sans vérifier son statut TVA</h2>
<p>Un freelance qui dépasse le seuil de franchise en base de TVA (37 500 euros pour les prestations de services en 2026) et continue à facturer sans TVA se retrouve personnellement redevable de la TVA sur toutes les factures émises depuis le dépassement. Il doit reverser la TVA à l'État sans pouvoir la récupérer auprès de ses clients après coup.</p>
<p><strong>La solution :</strong> surveiller son CA en permanence et activer immédiatement la TVA dès le dépassement. Indy envoie une alerte automatique avant le seuil.</p>

<h2>Erreur n°4 : ne pas appliquer les pénalités de retard</h2>
<p>Légalement, les pénalités de retard s'appliquent automatiquement dès le premier jour de retard, même sans relance. Beaucoup de freelances ne les réclament jamais par peur de "froisser" le client. Résultat : des clients habituels qui paient systématiquement en retard parce qu'il n'y a aucune conséquence.</p>
<p><strong>La solution :</strong> mentionner les pénalités de retard sur chaque facture (obligation légale), et les appliquer effectivement en cas de retard répété. Un logiciel avec relances automatiques (Freebe, Indy) envoie des rappels sans que vous ayez à intervenir, ce qui professionnalise la relation sans la rendre conflictuelle.</p>

<h2>Erreur n°5 : confondre date de facture et date de prestation</h2>
<p>La date d'émission de la facture détermine la période comptable à laquelle elle est rattachée. Si vous facturez en janvier 2027 une prestation réalisée en décembre 2026, les conséquences sur votre déclaration de revenus peuvent être significatives. Idem pour la TVA : c'est la date de la prestation qui détermine quand elle est exigible (pour les prestataires de services).</p>
<p><strong>La solution :</strong> facturer au plus vite après la réalisation de la prestation, idéalement le jour même ou dans la semaine. Un logiciel avec création de facture rapide depuis mobile (Indy, Tiime) encourage cette bonne habitude.</p>

<h2>Erreur n°6 : envoyer la facture sans accusé de réception</h2>
<p>En cas de litige, la date à laquelle le client a reçu la facture détermine le point de départ du délai de paiement. Un email sans suivi ne prouve rien. Certains clients de mauvaise foi contestent avoir reçu la facture pour gagner du temps.</p>
<p><strong>La solution :</strong> envoyer les factures par l'interface du logiciel, qui génère un accusé de réception automatique et un historique des envois. Pour les clients importants, demander une confirmation de réception explicite.</p>

<h2>Erreur n°7 : ne pas archiver correctement</h2>
<p>Les factures doivent être conservées 10 ans. Beaucoup de freelances stockent leurs factures dans un dossier sur leur disque dur local, sans backup. Un crash disque, et 10 ans de documents sont perdus, avec les risques juridiques et fiscaux que cela implique.</p>
<p><strong>La solution :</strong> utiliser un logiciel cloud qui s'occupe de l'archivage automatiquement sur des serveurs sécurisés avec redondance. En cas de contrôle fiscal dans 7 ans, vous retrouvez n'importe quelle facture en 10 secondes.</p>

<h2>Le commun de ces 7 erreurs</h2>
<p>Toutes ces erreurs ont une cause commune : la gestion manuelle de la facturation. Un Excel ou un Word maison oblige à tout gérer soi-même : les mentions, la numérotation, les alertes, les relances, l'archivage. Un logiciel automatise tout ça. Le coût de l'abonnement (7 à 25 euros par mois selon l'outil) est largement compensé par les risques évités et le temps gagné.</p>

<p>Découvrez notre sélection des meilleurs outils dans notre <a href="/comparatif">comparatif logiciels de facturation</a>, ou consultez directement les essais gratuits :</p>
<ul>
<li><a href="https://www.indy.fr/?ae=2183">Indy : essai gratuit 30 jours</a> (idéal auto-entrepreneurs)</li>
<li><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe : essai gratuit 30 jours</a> (idéal SASU/EURL et freelances)</li>
</ul>
    `.trim(),
  },
  {
    slug: 'pennylane-avis-test-complet',
    title: 'Pennylane avis 2026 : test complet du logiciel comptabilite pour independants',
    excerpt: 'Pennylane est-il le meilleur outil de comptabilite pour freelances et TPE ? Notre test apres 3 mois d\'utilisation. Tarifs, fonctionnalites, limites.',
    date: '2026-11-01',
    readTime: 13,
    category: 'Avis logiciels',
    keywords: ['pennylane avis', 'pennylane test', 'pennylane tarif', 'pennylane freelance', 'pennylane avis 2026', 'pennylane ou indy'],
    image: '/blog/pennylane-avis-test-complet.svg',
    metaDescription: 'Pennylane avis 2026 : notre test apres 3 mois. Tarifs detailles, fonctionnalites, points forts et faibles. Pour qui ca vaut vraiment le coup vs Indy et Freebe ?',
    content: `
<h2>Pennylane en bref : notre verdict 2026</h2>
<div style="background:#f0fdf4;border-left:4px solid #22c55e;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,3/5</p>
  <p style="margin:0.5rem 0 0;color:#15803d;">Recommande pour les freelances SASU/EURL qui ont un expert-comptable. Le meilleur outil pour la collaboration EC + comptabilite rigoureuse. Moins adapte si vous voulez juste facturer sans compta.</p>
</div>

<h2>Qu\'est-ce que Pennylane ?</h2>
<p>Pennylane est une plateforme de comptabilite et de gestion financiere fondee en 2020 a Paris par Arthur Waller. Son positionnement est unique dans l\'ecosysteme : il ne s\'adresse pas uniquement au freelance qui veut faire ses factures, mais au duo <strong>freelance + expert-comptable</strong>. L\'EC accede directement a votre dossier, voit vos transactions en temps reel et peut clore l\'exercice directement dans l\'outil.</p>
<p>En 2026, Pennylane revendique plus de 150 000 entreprises utilisatrices et une integration aupres de plus de 3 500 cabinets comptables en France. La levee de fonds de 40 millions EUR en 2023 a accelere son developpement.</p>

<h2>Tarifs Pennylane 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif mensuel</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Ce qui est inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Essentiel</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">26 EUR/mois</td>
      <td style="padding:9px 14px;">Facturation, synchro bancaire, tableau de bord, 1 user</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Business</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">59 EUR/mois</td>
      <td style="padding:9px 14px;">+ Collaboration EC avancee, declaration TVA auto, 3 users</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Business+</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">79 EUR/mois</td>
      <td style="padding:9px 14px;">+ 5 users, notes de frais, rapports avances</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Expert</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;">Sur devis</td>
      <td style="padding:9px 14px;">Pour cabinets comptables (gestion multi-dossiers)</td>
    </tr>
  </tbody>
</table>
</div>
<p>Essai gratuit 14 jours disponible. Facturation annuelle possible avec remise. Pas de carte bancaire requise pour le test.</p>

<h2>Les fonctionnalites en detail</h2>
<h3>Facturation et devis</h3>
<p>Pennylane permet de creer des factures et devis conformes aux exigences legales francaises. La personnalisation est bonne (logo, couleurs, mentions) et l\'envoi par email est integre. On note la generation automatique des factures recurrentes, pratique pour les abonnements ou prestations mensuelles. La creation de factures d\'acompte est disponible des l\'Essentiel.</p>

<h3>Reconciliation bancaire automatique</h3>
<p>C\'est le point fort incontestable de Pennylane : la synchronisation bancaire via Open Banking (200+ etablissements compatibles) importe vos transactions, les categorise automatiquement et les rattache a vos factures ou notes de frais. Le taux de categorisation automatique atteint 85-90% sur les comptes actifs. Resultat : votre comptabilite est quasiment a jour en temps reel, sans saisie manuelle.</p>

<h3>Collaboration avec l\'expert-comptable</h3>
<p>C\'est la differentiation majeure de Pennylane. L\'EC accede a votre espace avec les droits que vous lui accordez. Il peut valider des ecritures, categoriser les transactions restantes, preparer et valider la declaration de TVA directement dans l\'outil. Pour les structures avec un EC, c\'est un gain de plusieurs heures par trimestre -- et une reduction des honoraires comptables (moins de saisie = moins de temps facturable par l\'EC).</p>
<p>Plus de 3 500 cabinets utilisent l\'interface Expert Pennylane. Si votre EC est dans ce reseau, l\'onboarding est quasi-instantane.</p>

<h3>Tableau de bord financier</h3>
<p>Le dashboard Pennylane est l\'un des meilleurs du marche : CA du mois vs periode precedente, tresorerie en temps reel, factures en attente de paiement, TVA a declarer, echeancier. Tout est visible d\'un coup d\'oeil. Adapte a un freelance qui veut piloter son activite sans etre comptable.</p>

<h3>Declarations de TVA</h3>
<p>En plan Business, Pennylane calcule automatiquement votre TVA collectee et deductible chaque mois/trimestre et pre-remplit la declaration. D\'apres l\'aide de Pennylane lue le 24/12/2026, la teledeclaration de la TVA est reservee a l\'abonnement « Premium avec comptabilite internalisee » : le detail des offres et des lignes de la CA3 figure dans notre page sur la <a href="/blog/declaration-ca3-comment-la-remplir">declaration CA3</a>.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>Reconciliation bancaire hors pair</strong> : nettement superieure a Freebe et Indy en termes de taux de categorisation automatique</li>
<li><strong>Collaboration EC native</strong> : difference fondamentale par rapport a tous les concurrents sauf Tiime</li>
<li><strong>Dashboard financier excellent</strong> : clair, rassurant, actionnable</li>
<li><strong>Compatible facturation electronique 2026</strong> : PDP agreee, format Factur-X et UBL supportes</li>
<li><strong>Ecosysteme EC</strong> : si votre EC est partenaire Pennylane, l\'experience est sans couture</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Prix eleve</strong> : 26 EUR/mois minimum, 2x a 3x plus cher que Freebe pour la facturation seule</li>
<li><strong>Pas de time-tracking natif</strong> : si vous facturez a l\'heure, il faut associer Toggl ou Harvest</li>
<li><strong>Courbe d\'apprentissage</strong> : l\'outil est riche, il faut 1-2 semaines pour le maitriser</li>
<li><strong>Essai limite</strong> : 14 jours seulement (vs 30 jours pour Freebe et Indy)</li>
<li><strong>Pas adapte aux micro-entrepreneurs</strong> : l\'outil est dimensionne pour SASU/EURL, pas pour les AE sous seuil de TVA</li>
</ul>

<h2>Pour qui Pennylane est-il ideal ?</h2>
<ul>
<li>Freelance en <strong>SASU ou EURL</strong> avec un chiffre d\'affaires > 50 000 EUR</li>
<li>Structure qui <strong>travaille avec un expert-comptable</strong> et veut reduire ses honoraires</li>
<li>TPE de <strong>2 a 10 personnes</strong> qui veut une vision financiere rigoureuse</li>
<li>Profil qui <strong>facture en abonnement</strong> ou en recurrent (SaaS, agence)</li>
</ul>
<p>Pennylane est <strong>moins adapte</strong> si vous etes auto-entrepreneur sous le seuil de TVA, si vous voulez un outil ultrarapide pour faire juste des factures, ou si vous facturez exclusivement au temps passe (Freebe reste superieur pour ce cas).</p>

<h2>Comparaison Pennylane vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Freebe</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#4f46e5;">Indy</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Prix min.</td>
      <td style="padding:8px 12px;text-align:center;">26 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">9,90 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">29 EUR/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Synchro bancaire</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui (200+ banques)</td>
      <td style="padding:8px 12px;text-align:center;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Oui</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Declaration TVA auto</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui (Business)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Avancee (natif)</td>
      <td style="padding:8px 12px;text-align:center;">Basique</td>
      <td style="padding:8px 12px;text-align:center;">Bonne</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">SASU/EURL avec EC</td>
      <td style="padding:8px 12px;text-align:center;">Freelances SASU</td>
      <td style="padding:8px 12px;text-align:center;">AE, solo comptabilite</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Pennylane 2026</h2>
<p><strong>Pennylane est-il gratuit ?</strong> Non, Pennylane est un logiciel payant. Le plan Essentiel demarre a 26 EUR/mois. Un essai gratuit de 14 jours est disponible sans carte bancaire. Il n\'existe pas de version freemium permanente (contrairement a Tiime AE qui a une version gratuite pour les micro-entrepreneurs).</p>
<p><strong>Pennylane remplace-t-il l\'expert-comptable ?</strong> Non. Pennylane automatise et facilite la comptabilite, mais ne se substitue pas a un EC pour le bilan annuel, la liasse fiscale, les conseils fiscaux et les declarations complexes. Il est concu pour travailler AVEC l\'EC, pas le remplacer. En pratique, les freelances qui utilisent Pennylane avec un EC paient souvent moins d\'honoraires d\'EC car la saisie est reduite.</p>
<p><strong>Pennylane est-il compatible avec la facturation electronique obligatoire 2026 ?</strong> Oui, Pennylane est PDP (Plateforme de Dematerialisation Partenaire) agreee par l\'administration fiscale. Il peut emettre et recevoir des factures electroniques au format Factur-X (hybride PDF/XML) et UBL. Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a> pour tout comprendre.</p>
<p><strong>Peut-on utiliser Pennylane sans expert-comptable ?</strong> Oui, le plan Essentiel est concu pour les independants qui se gere seuls. Vous perdez en revanche la fonctionnalite cle de Pennylane (collaboration EC). Dans ce cas, Indy ou Freebe peuvent etre plus adaptes selon votre profil.</p>

<p>Decouvrez Pennylane via notre <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">lien de partenariat</a> ou comparez-le dans notre <a href="/blog/pennylane-vs-indy">comparatif Pennylane vs Indy</a>.</p>
    `.trim(),
  },
  {
    slug: 'note-de-frais-freelance-logiciel',
    title: 'Notes de frais freelance : quel logiciel utiliser en 2026 ?',
    excerpt: 'Repas clients, transports, materiel : comment gerer vos notes de frais efficacement et les deduire de vos revenus.',
    date: '2026-11-03',
    readTime: 7,
    category: 'Guides',
    keywords: ['note de frais freelance', 'deduction frais freelance', 'logiciel note de frais indépendant'],
    image: '/blog/note-de-frais-freelance-logiciel.svg',
    content: `
<h2>Qu\'est-ce qu\'une note de frais pour un freelance ?</h2>
<p>En tant que freelance ou independant, vous engagez des depenses pour votre activite professionnelle : repas avec des clients, transports, abonnements logiciels, materiel informatique, formation... Ces depenses sont deductibles de vos revenus professionnels, ce qui reduit votre base imposable. Mais encore faut-il les documenter correctement.</p>
<p>Une note de frais est le document qui justifie ces depenses aupres de l\'administration fiscale ou de votre expert-comptable. Sans justificatif, la deduction est refusee en cas de controle.</p>

<h2>Ce que vous pouvez deduire (et ce que vous ne pouvez pas)</h2>
<h3>Deductible</h3>
<ul>
<li>Repas avec clients ou partenaires (avec justificatif et nom des convives)</li>
<li>Transports professionnels (train, avion, taxi, Uber sur mission)</li>
<li>Abonnements logiciels professionnels</li>
<li>Materiel de bureau et informatique</li>
<li>Formation et livres professionnels</li>
<li>Telephone et internet (prorata usage pro)</li>
</ul>
<h3>Non deductible ou partiel</h3>
<ul>
<li>Repas seul au bureau : 50% seulement au-dela du seuil URSSAF</li>
<li>Amendes et contraventions : jamais deductibles</li>
<li>Vetements non specifiques a la profession</li>
<li>Loyer domicile (sauf si espace dedie et bail commercial)</li>
</ul>

<h2>Les logiciels qui gerent les notes de frais</h2>
<h3>Freebe : le meilleur pour les freelances en societe</h3>
<p>Freebe integre un module de notes de frais complet : scan du justificatif par photo, categorisation automatique, lien avec la comptabilite. Vous pouvez aussi vous rembourser vos frais directement depuis l\'outil. Note : disponible sur le plan Comptabilite (24,99 EUR/mois).</p>

<h3>Indy : suffisant pour les micro-entrepreneurs</h3>
<p>Indy permet la categorisation des depenses par connexion bancaire et le scan de justificatifs. Moins complet que Freebe pour les notes de frais, mais suffit pour un auto-entrepreneur qui a peu de frais a suivre.</p>

<h3>Pennylane : ideal si vous avez un expert-comptable</h3>
<p>Pennylane centralise les notes de frais et les soumet directement a votre EC pour validation. La reconciliation bancaire automatique fait gagner beaucoup de temps sur la categorisation.</p>

<h2>Le conseil pratique : la regle d\'or</h2>
<p>Quel que soit le logiciel choisi, la regle est simple : <strong>photographiez chaque justificatif le jour meme</strong> et ne gardez pas les tickets papier. L\'administration fiscale accepte les justificatifs numeriques depuis 2016. Un recu perdu est un frais non deductible.</p>

<p>Consultez notre <a href="/comparatif">comparatif des logiciels de facturation</a> pour choisir celui qui correspond a votre situation.</p>
    `.trim(),
  },
  {
    slug: 'sasu-eurl-choisir-statut-freelance',
    title: 'SASU ou EURL : quel statut choisir pour votre activite freelance ?',
    excerpt: 'SASU et EURL sont les deux formes juridiques les plus populaires chez les freelances. On compare la fiscalite, les charges et les obligations.',
    date: '2026-11-05',
    readTime: 8,
    category: 'Guides',
    keywords: ['sasu vs eurl freelance', 'choisir statut freelance', 'sasu eurl differences', 'statut juridique independant'],
    image: '/blog/sasu-eurl-choisir-statut-freelance.svg',
    content: `
<h2>SASU et EURL : deux structures similaires, des differences importantes</h2>
<p>La SASU (Societe par Actions Simplifiee Unipersonnelle) et l\'EURL (Entreprise Unipersonnelle a Responsabilite Limitee) sont les deux formes societales les plus adoptees par les freelances en France. Les deux offrent la protection de la responsabilite limitee, mais elles different sur des points cruciaux : le regime social du dirigeant, la fiscalite et les obligations administratives.</p>

<h2>Le regime social : assimile-salarie vs TNS</h2>
<p>C\'est la difference la plus importante. En SASU, le president est <strong>assimile-salarie</strong> : il cotise au regime general de la Securite sociale, beneficie des memes droits qu\'un salarie (sauf chomage), mais paye des charges sociales elevees (environ 70% sur la remuneration en brut).</p>
<p>En EURL, le gerant est <strong>travailleur non salarie (TNS)</strong> : il cotise a la SSI (anciennement RSI). Les charges sont moins elevees (environ 45% sur la remuneration), mais la protection sociale est moindre (retraite plus faible, pas d\'arret maladie les 3 premiers jours).</p>

<h2>La fiscalite : IS et options</h2>
<h3>SASU</h3>
<p>La SASU est soumise a l\'IS (Impot sur les Societes) par defaut : 15% sur les premiers 42 500 EUR de benefices, 25% au-dela. Le president peut se verser un salaire (charge deductible) et/ou des dividendes (flat tax 30% ou bareme progressif). La remuneration du president est une charge deductible pour la societe.</p>

<h3>EURL</h3>
<p>L\'EURL peut choisir l\'IR (Impot sur le Revenu) ou l\'IS. L\'IR est adapte aux premiers exercices avec peu de benefices, mais peut devenir penalisant au-dela de 30 000-40 000 EUR de revenus. L\'IS est souvent prefere a partir de ce seuil.</p>

<h2>Quel statut pour quel profil ?</h2>
<ul>
<li><strong>SASU</strong> : ideal si vous voulez maximiser votre protection sociale, si vous avez des revenus eleves et souhaitez des dividendes optimises, ou si vous envisagez des levees de fonds futures</li>
<li><strong>EURL</strong> : ideal si vous voulez minimiser vos charges sociales, si vous demarrez et avez un revenu moderement, ou si la simplicite administrative est importante</li>
</ul>

<h2>Les logiciels de facturation adaptes a chaque statut</h2>
<p>Que vous soyez en SASU ou EURL, les obligations de facturation sont identiques. Les logiciels comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> et <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> sont parfaitement adaptes aux deux statuts. Ils gerent la TVA, les mentions legales et l\'export comptable requis dans les deux cas.</p>

<p>Pour approfondir le choix de votre logiciel de facturation, consultez notre <a href="/comparatif">comparatif complet</a>.</p>
    `.trim(),
  },
  {
    slug: 'indy-avis-test-complet',
    title: 'Indy avis 2026 : test complet du logiciel pour auto-entrepreneurs et freelances',
    excerpt: 'Indy est-il vraiment le meilleur logiciel pour micro-entrepreneurs ? Notre test apres 2 mois : tarifs, fonctionnalites, points forts et limites.',
    date: '2026-11-07',
    readTime: 12,
    category: 'Avis logiciels',
    keywords: ['indy avis', 'indy logiciel test', 'indy freelance', 'indy auto entrepreneur', 'indy avis 2026', 'indy vs pennylane'],
    image: '/blog/indy-avis-test-complet.svg',
    metaDescription: 'Indy avis 2026 : notre test apres 2 mois d\'utilisation. Tarifs, synchro bancaire, declarations TVA, app mobile. Pour qui c\'est le meilleur choix vs Freebe et Pennylane ?',
    content: `
<h2>Indy en bref : notre verdict 2026</h2>
<div style="background:#eff6ff;border-left:4px solid #3b82f6;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,4/5</p>
  <p style="margin:0.5rem 0 0;color:#1d4ed8;">Le meilleur choix pour les micro-entrepreneurs et auto-entrepreneurs qui veulent une gestion ultra-simple. Interface la plus intuitive du marche. Moins adapte aux SASU/EURL avec des besoins avances.</p>
</div>

<h2>Presentation d\'Indy</h2>
<p>Indy (anciennement Georges, rebaptise en 2021) est un logiciel de gestion pour independants francais fonde a Paris. Son positionnement est clair : simplifier au maximum la gestion administrative des micro-entrepreneurs et freelances, avec une promesse de <strong>10 minutes par mois</strong> pour tenir sa comptabilite a jour.</p>
<p>En 2026, Indy compte plus de 300 000 utilisateurs et s\'affirme comme le leader sur le segment micro-entrepreneur. L\'outil a fortement evolue depuis son rebapteme : declarations URSSAF integrees, collaboration EC, et plan Starter gratuit pour les debutants.</p>

<h2>Tarifs Indy 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Ce qui est inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Starter</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">Gratuit</td>
      <td style="padding:9px 14px;">Facturation de base, 1 compte bancaire, 10 transactions/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Solo</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#3b82f6;">9 EUR/mois</td>
      <td style="padding:9px 14px;">Synchro bancaire illimitee, declarations URSSAF, notes de frais, alertes seuils</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Pro</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#3b82f6;">18 EUR/mois</td>
      <td style="padding:9px 14px;">+ Multi-compte, relances auto, export comptable avance, collaboration EC</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Business</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#3b82f6;">29 EUR/mois</td>
      <td style="padding:9px 14px;">+ Multi-utilisateurs, declarations TVA, bilans simplifies, suivi tresorerie</td>
    </tr>
  </tbody>
</table>
</div>
<p>Essai gratuit 30 jours sur les plans payants, sans carte bancaire requise. Facturation annuelle disponible avec reduction.</p>

<h2>Les fonctionnalites en detail</h2>
<h3>Synchronisation bancaire</h3>
<p>La connexion bancaire est le coeur d\'Indy. Elle importe vos transactions en temps reel via Open Banking (150+ etablissements compatibles), les categorise automatiquement et les attribue a la bonne colonne comptable. La reconnaissance automatique depasse 90% sur les comptes bien etablis, ce qui reduit drastiquement la saisie manuelle. Particularite d\'Indy : la categorisation est pre-parametree pour les regimes micro, avec les categories URSSAF directement utilisables.</p>

<h3>Facturation et devis</h3>
<p>Indy permet de creer des factures et devis conformes aux exigences legales francaises. L\'interface est epuree et la creation d\'une facture prend moins de 2 minutes. Les fonctionnalites couvrent les besoins standards : logo, mentions obligatoires, envoi par email, factures recurrentes. Points faibles vs Freebe : pas de suivi de temps integre, signatures electroniques absentes du plan de base, relances moins configurables.</p>

<h3>Declarations URSSAF et seuils</h3>
<p>C\'est la killer feature d\'Indy pour les micro-entrepreneurs : calcul automatique du CA a declarer chaque mois ou trimestre, pre-remplissage de la declaration URSSAF, et surtout des <strong>alertes de seuils</strong> qui vous avertissent quand vous approchez du plafond TVA (37 500 EUR de CA pour les services) ou des limites du regime micro. Pour un AE qui ne veut pas de mauvaise surprise en fin d\'annee, c\'est rassurant.</p>

<h3>Declaration de TVA</h3>
<p>Indy prepare la declaration de TVA du regime reel normal (CA3) : d\'apres sa page des prix lue le 23/12/2026, les declarations de TVA sont incluses a partir de l\'offre Autonomie, et la teletransmission de la declaration est facultative. Le detail figure dans notre page sur la <a href="/blog/declaration-ca3-comment-la-remplir">declaration CA3</a>.</p>

<h3>Notes de frais</h3>
<p>Scan photo des justificatifs (iOS et Android), reconnaissance automatique du montant et de la date, categorisation intelligente. L\'export est disponible en PDF et Excel. Pour les plans Solo et au-dessus, les notes de frais s\'integrent directement dans la comptabilite simplifee.</p>

<h3>Application mobile</h3>
<p>L\'application iOS et Android d\'Indy est l\'une des mieux notees du marche (4,7/5 sur l\'App Store). Toutes les fonctionnalites cles sont disponibles en mobilite : scan de justificatifs, creation de devis, validation de transactions, suivi du CA en temps reel. Un vrai point fort pour les freelances souvent en deplacement.</p>

<h3>Collaboration expert-comptable</h3>
<p>Depuis le plan Pro, votre EC accede a votre espace pour consulter les pieces et valider les ecritures. L\'integration est moins poussee que Pennylane (qui est concu pour ce use-case), mais couvre largement les besoins standards d\'un independant avec un EC externe.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qu\'on a aime</h3>
<ul>
<li><strong>Interface la plus intuitive du marche</strong> : vraiment accessible aux non-comptables, onboarding en 10 minutes</li>
<li><strong>Synchro bancaire excellente</strong> : 90%+ de categorisation auto, mise a jour en temps reel</li>
<li><strong>Alertes de seuils et de TVA</strong> : unique sur le marche pour la securite des micro-entrepreneurs</li>
<li><strong>Plan Starter gratuit</strong> : pour tester sans engagement ni carte bancaire</li>
<li><strong>App mobile top</strong> : 4,7/5 sur l\'App Store, toutes les fonctionnalites en mobilite</li>
<li><strong>Compatible facturation electronique 2026</strong> : formats requis supportes</li>
</ul>
<h3>Les limites a connaitre</h3>
<ul>
<li><strong>Pas de time-tracking</strong> : si vous facturez a l\'heure ou au TJM, Freebe reste superieur</li>
<li><strong>Collaboration EC moins poussee que Pennylane</strong> : pour une vraie comptabilite EC avec bilan, Pennylane va plus loin</li>
<li><strong>Moins adapte aux societes (SASU/EURL)</strong> : certaines fonctionnalites avancees manquent pour les structures avec TVA et bilan annuel</li>
<li><strong>Plan Starter tres limite</strong> : 10 transactions/mois seulement, peu utile au dela des premiers tests</li>
</ul>

<h2>Pour qui Indy est-il ideal ?</h2>
<ul>
<li><strong>Auto-entrepreneur</strong> avec un CA regulier qui veut automatiser ses declarations URSSAF</li>
<li><strong>Freelance debutant</strong> qui veut un outil simple sans courbe d\'apprentissage</li>
<li><strong>Independant sous seuil TVA</strong> qui veut etre alerte avant de le franchir</li>
<li><strong>Profil mobile</strong> qui gere beaucoup depuis son telephone</li>
</ul>
<p>Indy est <strong>moins adapte</strong> si vous facturez exclusivement au temps passe, si vous avez une SASU/EURL avec des besoins comptables avances, ou si votre expert-comptable a besoin d\'un acces profond et natif a votre dossier.</p>

<h2>Comparaison Indy vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#3b82f6;">Indy</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Freebe</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Prix min.</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Gratuit</td>
      <td style="padding:8px 12px;text-align:center;">9,90 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">26 EUR/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Alertes seuils micro/TVA</td>
      <td style="padding:8px 12px;text-align:center;color:#3b82f6;font-weight:600;">Oui (unique)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Declaration URSSAF auto</td>
      <td style="padding:8px 12px;text-align:center;color:#3b82f6;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:8px 12px;text-align:center;">Bonne</td>
      <td style="padding:8px 12px;text-align:center;">Basique</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Avancee</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">AE, micro, debutants</td>
      <td style="padding:8px 12px;text-align:center;">Freelances SASU</td>
      <td style="padding:8px 12px;text-align:center;">SASU/EURL avec EC</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Indy 2026</h2>
<p><strong>Indy est-il gratuit ?</strong> Oui, Indy propose un plan Starter gratuit sans limitation de duree. Attention : ce plan est tres limite (10 transactions/mois, 1 compte bancaire, pas de synchro bancaire automatique complete). Pour un usage reel, le plan Solo a 9 EUR/mois est le minimum recommande. Un essai gratuit 30 jours du plan payant est disponible sans carte bancaire.</p>
<p><strong>Indy convient-il aux micro-entrepreneurs ?</strong> C\'est son coeur de cible. Indy est l\'un des seuls logiciels a integrer nativement les declarations URSSAF et les alertes de seuils du regime micro. Si vous etes AE, Indy est probablement le logiciel le plus adapte a votre situation, avec Tiime AE comme alternative gratuite.</p>
<p><strong>Quelle est la difference entre Indy et Freebe ?</strong> Indy cible en priorite les micro-entrepreneurs et AE, avec des fonctionnalites specifiques au regime micro (declarations URSSAF, alertes seuils). Freebe cible plutot les freelances en SASU/EURL et integre un time-tracking natif. Pour un AE : Indy. Pour un freelance en societe qui facture a la journee : Freebe. Notre <a href="/blog/pennylane-vs-indy">comparatif Pennylane vs Indy</a> va plus loin.</p>
<p><strong>Indy est-il compatible avec la facturation electronique obligatoire 2026 ?</strong> Oui, Indy supporte les formats de facturation electronique requis par la reforme 2026. Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a> pour tout comprendre sur cette obligation.</p>

<p>Essayez Indy gratuitement pendant 30 jours via notre <a href="https://www.indy.fr/?ae=2183">lien affilie</a>, ou decouvrez notre <a href="/blog/pennylane-vs-indy">comparatif Pennylane vs Indy</a>.</p>
    `.trim(),
  },
  {
    slug: 'tiime-avis-test-complet',
    title: 'Tiime Avis 2026 : test complet du logiciel de facturation',
    excerpt: 'Notre avis detaille sur Tiime apres 30 jours de test. Tarifs Tiime AE et Account, fonctionnalites, collaboration EC et comparatif concurrents.',
    date: '2026-11-01',
    readTime: 12,
    category: 'Avis logiciels',
    keywords: ['tiime avis', 'tiime test', 'tiime logiciel facturation', 'tiime comptabilite', 'tiime avis 2026', 'tiime ae gratuit'],
    image: '/blog/tiime-avis-test-complet.svg',
    metaDescription: 'Tiime avis 2026 : notre test apres 30 jours. Tarifs Tiime AE (gratuit) et Account, fonctionnalites, points forts et faibles. Pour qui c\'est le meilleur choix ?',
    content: `
<h2>Tiime en bref : notre verdict 2026</h2>
<div style="background:#faf5ff;border-left:4px solid #9333ea;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,2/5</p>
  <p style="margin:0.5rem 0 0;color:#7c3aed;">Tres bien positionne pour les independants qui travaillent avec un expert-comptable. Plan AE gratuit unique sur le marche. Moins adapte si vous voulez gerer en solo sans EC.</p>
</div>

<h2>Presentation de Tiime</h2>
<p>Tiime se distingue de la concurrence par un positionnement original : il est concu pour fonctionner en collaboration etroite avec votre expert-comptable. La plateforme propose deux applications complementaires -- <strong>Tiime AE</strong> (pour les auto-entrepreneurs, gratuit) et <strong>Tiime Account</strong> (pour les TPE et independants en societe) -- qui partagent les donnees en temps reel avec le cabinet comptable.</p>
<p>Rachetee par le groupe Cegid en 2022, Tiime s\'appuie sur un reseau de plus de 1 500 cabinets partenaires qui deploient l\'outil chez leurs clients. C\'est un avantage majeur si votre EC est dans ce reseau.</p>

<h2>Tarifs Tiime 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Ce qui est inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Tiime AE Gratuit</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#059669;">Gratuit</td>
      <td style="padding:9px 14px;">Facturation illimitee, suivi CA, devis, 1 user (auto-entrepreneur uniquement)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Tiime AE Pro</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#9333ea;">9,90 EUR/mois</td>
      <td style="padding:9px 14px;">+ Synchro bancaire, notes de frais, relances, collaboration EC</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Tiime Account</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#9333ea;">19 EUR/mois</td>
      <td style="padding:9px 14px;">SASU/EURL, declaration TVA, 2 users, espace EC avance, bilan simplifie</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Offre Cabinet</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;">Sur devis</td>
      <td style="padding:9px 14px;">Pour experts-comptables qui deploient Tiime chez leurs clients</td>
    </tr>
  </tbody>
</table>
</div>
<p>Le plan AE gratuit est l\'un des seuls plans vraiment gratuits et sans limite de temps sur le marche. Parfait pour demarrer sans risque.</p>

<h2>Fonctionnalites en detail</h2>
<h3>Facturation et devis</h3>
<p>Creation de factures et devis conformes aux exigences legales francaises. L\'interface est epuree et la creation d\'une facture prend moins de 2 minutes. Les templates sont personnalisables (logo, couleurs, mentions). Envoi par email integre avec suivi d\'ouverture. Factures recurrentes disponibles sur les plans payants. Compatible facturation electronique 2026 (Tiime est PDP agreee).</p>

<h3>Collaboration expert-comptable</h3>
<p>C\'est la differentiation cle de Tiime. Votre expert-comptable accede a votre espace via l\'interface Tiime Cabinet et voit en temps reel : toutes vos pieces comptables, vos transactions categorisees, vos notes de frais scannees. Il peut valider des ecritures, creer des annotations, prendre en charge la declaration de TVA. Pour les cabinets partenaires Tiime (1 500+), l\'integration est quasi-instantanee.</p>

<h3>Synchronisation bancaire</h3>
<p>Open Banking compatible avec les principales banques francaises (150+). Categorisation automatique des transactions avec IA. Sur le plan AE Pro et au-dessus, les transactions s\'integrent directement dans la comptabilite simplifee et sont visibles par l\'EC en temps reel. Taux de categorisation autour de 85%.</p>

<h3>Notes de frais</h3>
<p>Scan photo sur iOS et Android, reconnaissance automatique du montant et de la date par OCR. Les justificatifs sont classes et exportables en PDF. Sur le plan Account, ils s\'integrent dans la comptabilite TVA automatiquement.</p>

<h3>Application mobile</h3>
<p>Application iOS et Android bien concue. Creation de factures, scan de notes de frais, suivi du CA en temps reel. Interface plus simple que Freebe mais suffisante pour 90% des usages en mobilite.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>Plan AE gratuit illimite</strong> : unique sur le marche, vraiment fonctionnel pour facturer sans rien payer</li>
<li><strong>Collaboration EC native</strong> : le reseau Cegid de 1 500 cabinets est un avantage decisif</li>
<li><strong>Interface epuree</strong> : prise en main tres rapide, meme pour les non-techniciens</li>
<li><strong>PDP agreee facturation electronique 2026</strong> : obligation legale couverte</li>
<li><strong>Notes de frais par IA</strong> : scan photo efficace</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Pas de time-tracking</strong> : si vous facturez a l\'heure, Freebe reste superieur</li>
<li><strong>Moins adapte sans EC</strong> : si vous gerez tout en solo, Indy ou Freebe sont plus autonomes</li>
<li><strong>Synchro bancaire limitee sur Gratuit</strong> : il faut passer au plan payant pour l\'avoir completement</li>
<li><strong>Moins de fonctionnalites SASU/EURL que Pennylane</strong> : pour une compta avancee avec EC, Pennylane va plus loin</li>
</ul>

<h2>Pour qui Tiime est-il ideal ?</h2>
<ul>
<li><strong>Auto-entrepreneur debutant</strong> qui veut facturer gratuitement sans s\'engager</li>
<li><strong>Independant dont l\'EC est partenaire Tiime</strong> : l\'integration est alors parfaite</li>
<li><strong>TPE de 1-3 personnes</strong> avec un cabinet comptable qui veut reduire les echanges manuels</li>
<li><strong>AE qui veut la collaboration EC sans payer cher</strong> : Tiime AE Pro a 9,90 EUR/mois vs 29 EUR/mois pour Pennylane</li>
</ul>

<h2>Comparaison Tiime vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#9333ea;">Tiime</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#3b82f6;">Indy</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Plan gratuit</td>
      <td style="padding:8px 12px;text-align:center;color:#9333ea;font-weight:600;">Oui (AE)</td>
      <td style="padding:8px 12px;text-align:center;">Oui (tres limite)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:8px 12px;text-align:center;color:#9333ea;font-weight:600;">Avancee (Cegid)</td>
      <td style="padding:8px 12px;text-align:center;">Bonne</td>
      <td style="padding:8px 12px;text-align:center;">Avancee</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Declaration TVA</td>
      <td style="padding:8px 12px;text-align:center;">Oui (Account)</td>
      <td style="padding:8px 12px;text-align:center;">Oui (Business)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui (Business)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">AE + EC Cegid</td>
      <td style="padding:8px 12px;text-align:center;">AE debutants</td>
      <td style="padding:8px 12px;text-align:center;">SASU/EURL EC</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Tiime 2026</h2>
<p><strong>Tiime AE est-il vraiment gratuit ?</strong> Oui, le plan Tiime AE Gratuit est sans limite de duree et sans carte bancaire. Il inclut la facturation illimitee, le suivi du CA et les devis. La synchronisation bancaire et les notes de frais necessitent le plan AE Pro a 9,90 EUR/mois. C\'est l\'un des seuls plans veritablement gratuits et fonctionnels pour facturer.</p>
<p><strong>Tiime convient-il si je n\'ai pas d\'expert-comptable ?</strong> Oui, mais vous perdez sa valeur ajoutee principale. Sans EC, Indy est souvent plus adapte (alertes de seuils, declarations URSSAF integrees). Tiime reste pertinent pour sa gratuite (plan AE) et son interface simple.</p>
<p><strong>Tiime est-il compatible avec la reforme de facturation electronique 2026 ?</strong> Oui, Tiime est PDP (Plateforme de Dematerialisation Partenaire) agreee. Il supporte les formats Factur-X et UBL requis par la reforme. Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a>.</p>
<p><strong>Quelle est la difference entre Tiime AE et Tiime Account ?</strong> Tiime AE est destine exclusivement aux auto-entrepreneurs (regime micro). Tiime Account couvre les freelances en societe (SASU, EURL, SARL) avec TVA, bilan simplifie et plusieurs utilisateurs. Si vous passez en societe, vous devrez migrer vers Tiime Account ou changer d\'outil.</p>

<p>Essayez Tiime gratuitement via notre <a href="https://c3po.link/QsBurabSNE">lien affilie</a>, ou comparez-le dans notre <a href="/comparatif/tiime-vs-pennylane">comparatif Tiime vs Pennylane</a>.</p>
<p>Tiime face à Freebe : voir le <a href="/comparatif/freebe-vs-tiime">comparatif Freebe contre Tiime</a> et la <a href="/comparatif/tiime">fiche comparatif Tiime</a>.</p>
    `.trim(),
  },
  {
    slug: 'shine-avis-test-complet',
    title: 'Shine Avis 2026 : test complet du compte pro pour freelances',
    excerpt: 'Shine avis 2026 apres 30 jours de test : tarifs Basic/Plus/Pro, mise de cote automatique, IBAN pro, facturation et comparatif concurrents pour freelances et AE.',
    date: '2026-11-02',
    readTime: 13,
    category: 'Avis logiciels',
    keywords: ['shine avis', 'shine compte pro', 'shine freelance', 'shine test 2026', 'shine tarif', 'shine vs indy', 'meilleur compte pro freelance'],
    image: '/blog/shine-avis-test-complet.svg',
    metaDescription: 'Shine avis 2026 : notre test complet apres 30 jours. Tarifs Basic (7,90), Plus (13,90), Pro (24,90), mise de cote automatique, IBAN pro, facturation. Pour qui ?',
    content: `
<h2>Shine en bref : notre verdict 2026</h2>
<div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,3/5</p>
  <p style="margin:0.5rem 0 0;color:#92400e;">La solution tout-en-un la plus complete pour les freelances et AE qui veulent combiner compte bancaire pro et facturation. La mise de cote automatique est unique sur le marche. Pas le moins cher si vous avez deja une banque pro.</p>
</div>

<h2>Presentation de Shine</h2>
<p>Shine n'est pas un simple logiciel de facturation : c'est un <strong>compte bancaire professionnel complet</strong>, agreee par l'ACPR, concu specifiquement pour les freelances, auto-entrepreneurs et petites entreprises. Il integre IBAN francais, carte Mastercard, facturation, et outils de gestion en une seule application mobile et web.</p>
<p>Fonde en 2017 et rachetee par le groupe Societe Generale en 2022, Shine compte aujourd'hui plus de 100 000 professionnels independants clients. C'est l'une des seules solutions qui combine veritablement banque et gestion dans un meme outil concu pour les indeps.</p>

<h2>Tarifs Shine 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Ce qui est inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Shine Basic</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#f59e0b;">7,90 EUR/mois</td>
      <td style="padding:9px 14px;">IBAN pro, carte virtuelle Mastercard, facturation illimitee, app mobile, support chat</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Shine Plus</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#f59e0b;">13,90 EUR/mois</td>
      <td style="padding:9px 14px;">+ Carte physique, mise de cote auto, 2 sous-comptes, encaissement CB en ligne, rappels fiscaux</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Shine Pro</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#f59e0b;">24,90 EUR/mois</td>
      <td style="padding:9px 14px;">+ 4 sous-comptes, 2 cartes physiques, export comptable, integrations avancees (Pennylane, etc.)</td>
    </tr>
  </tbody>
</table>
</div>
<p>Tous les plans incluent : pas de frais de tenue de compte, virements SEPA illimites, notifications en temps reel. Les tarifs sont HT.</p>

<h2>Fonctionnalites en detail</h2>
<h3>Compte bancaire professionnel</h3>
<p>IBAN francais (FR76...) fourni sous 24-48h apres ouverture de compte. Compte agreee ACPR, fonds garanti jusqu'a 100 000 EUR par le Fonds de Garantie des Depots (meme protection qu'une vraie banque). Virement SEPA instantane disponible (frais selon plan). Prelevement autorise. Compatible avec tous les outils de paiement en ligne (Stripe, PayPal, etc.). Pas de decouvert autorise par defaut.</p>

<h3>La mise de cote automatique (fonctionnalite phare)</h3>
<p>C'est LA differentiation de Shine sur le marche. Des que vous recevez un paiement, Shine peut automatiquement provisionner un pourcentage pour : vos cotisations URSSAF (22% pour un AE en services), votre TVA (si applicable), votre impot sur le revenu. Les fonds sont places dans un sous-compte dedie, invisible au quotidien. Resultat : quand l'echeance arrive, l'argent est la. Cette fonctionnalite est disponible sur Shine Plus et Pro.</p>

<h3>Facturation integree</h3>
<p>Creation de factures et devis directement dans l'app Shine (mobile et web). Templates personnalisables, logo, mentions legales pre-remplies. Envoi par email avec suivi d'ouverture. Paiement en ligne integre (lien de paiement CB). Suivi du statut (envoye / vu / paye / en retard). La facturation Shine est fonctionnelle mais moins avancee que Freebe pour la gestion de projets ou Pennylane pour la comptabilite. Compatible facturation electronique 2026.</p>

<h3>Cartes bancaires</h3>
<p>Carte virtuelle Mastercard disponible des ouverture (Basic). Carte physique sur Shine Plus et Pro. Plafonds personnalisables. Carte de voyage avec conversion devises (frais de change appliques). Notifications push instantanees a chaque transaction. Blocage/deblocage en 1 clic depuis l'app.</p>

<h3>Application mobile</h3>
<p>Application iOS et Android notee 4,8/5 sur l'App Store (140 000+ avis). Interface tres soignee, fluide et rapide. Scan de justificatifs pour les notes de frais. Categorisation automatique des depenses. Consultation du solde en temps reel. Comparee aux apps bancaires traditionnelles, l'experience est incomparable.</p>

<h3>Support client</h3>
<p>Chat en ligne disponible 7j/7 avec des conseillers humains (pas de bot). Temps de reponse moyen sous 5 minutes en journee. Email et FAQ tres complets. C'est un point fort majeur par rapport aux neo-banques classiques ou le support est souvent inexistant ou lent.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>Mise de cote automatique</strong> : unique sur le marche, indispensable pour les AE qui galere avec les provisions URSSAF</li>
<li><strong>IBAN pro agreeee ACPR</strong> : securite bancaire reelle, pas un simple compte de paiement</li>
<li><strong>App mobile 4,8/5</strong> : la meilleure experience mobile de sa categorie</li>
<li><strong>Support humain 7j/7</strong> : rare et precieux pour un independant qui a un probleme urgent</li>
<li><strong>Tout-en-un</strong> : un seul outil pour la banque + la facturation + les provisions fiscales</li>
<li><strong>Rachat Societe Generale</strong> : plus de visibilite long terme, infrastructure solide</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Pas de suivi de temps</strong> : pour facturer a l'heure, il faut un autre outil (Freebe, Toggl, etc.)</li>
<li><strong>Comptabilite moins avancee</strong> : pour la TVA et le bilan, Pennylane ou un EC restent necessaires en SASU/EURL</li>
<li><strong>Tarif plus eleve si vous avez deja une banque</strong> : si vous avez deja un compte pro ailleurs, le Basic a 7,90 EUR/mois se justifie moins</li>
<li><strong>Pas de plan gratuit</strong> : contrairement a Tiime AE, aucun plan free</li>
<li><strong>Encaissement CB payant</strong> : disponible uniquement sur Plus et Pro, avec commission</li>
</ul>

<h2>Pour qui Shine est-il ideal ?</h2>
<ul>
<li><strong>Auto-entrepreneur avec un CA regulier</strong> qui veut centraliser sa banque pro et sa facturation sans jongler entre plusieurs outils</li>
<li><strong>Freelance debutant</strong> qui ouvre son premier compte pro et veut une solution simple et fiable</li>
<li><strong>Independant sous seuil TVA</strong> : la mise de cote URSSAF fait toute la difference quand on gere ses charges seul</li>
<li><strong>Mobile first</strong> : si vous gerez votre activite depuis votre telephone, l'app Shine est sans egal</li>
<li><strong>Pas pour les SASU/EURL complexes</strong> : pour une compta de societe avec bilan, TVA, etc., Pennylane + un EC s'impose</li>
</ul>

<h2>Comparaison Shine vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#f59e0b;">Shine</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#3b82f6;">Indy</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Freebe</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">IBAN pro inclus</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui (natif)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Mise de cote auto</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui (Plus+)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Declaration URSSAF</td>
      <td style="padding:8px 12px;text-align:center;">Rappels seuls</td>
      <td style="padding:8px 12px;text-align:center;color:#3b82f6;font-weight:600;">Auto (Business)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">AE tout-en-un</td>
      <td style="padding:8px 12px;text-align:center;">AE compta auto</td>
      <td style="padding:8px 12px;text-align:center;">Freelance projet</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Shine 2026</h2>
<p><strong>Shine est-il une vraie banque ?</strong> Oui, Shine est un etablissement de paiement agreee par l'ACPR (Autorite de Controle Prudentiel et de Resolution), rattache au groupe Societe Generale depuis 2022. Les fonds sont garantis jusqu'a 100 000 EUR par le Fonds de Garantie des Depots. Ce n'est donc pas un simple "compte de paiement" comme certains concurrents.</p>
<p><strong>Peut-on utiliser Shine sans etre auto-entrepreneur ?</strong> Oui, Shine fonctionne pour tous les statuts : AE, SASU, EURL, SARL, SAS. Cependant, pour une societe avec comptabilite complexe (TVA, bilan), Shine devra etre combine avec un logiciel comptable dedie comme Pennylane. Shine est optimise pour les profils simples (AE, solo).</p>
<p><strong>Shine est-il compatible avec la facturation electronique 2026 ?</strong> Oui, Shine supporte les formats Factur-X pour la facturation electronique obligatoire a partir de 2026. La mise en conformite est assure sans action specifique de votre part.</p>
<p><strong>Quelle est la difference entre Shine et Qonto ?</strong> Qonto et Shine sont deux neobanques pro qui se ressemblent. Shine est plus oriente auto-entrepreneurs (mise de cote, simplicite), tandis que Qonto vise plutot les PME avec plusieurs employes (gestion de depenses equipe, virements de masse). Pour un freelance seul, Shine est generalement plus adapte et moins cher.</p>

<p>Ouvrez votre compte Shine via notre <a href="https://c3po.link/nQR5AyKCjc">lien partenaire</a>, ou comparez-le dans notre <a href="/comparatif">comparatif complet</a>.</p>
<p>Shine face à Indy : voir la <a href="/comparatif/shine">fiche comparatif Shine</a> et le <a href="/comparatif/shine-vs-indy">comparatif Shine contre Indy</a>.</p>
    `.trim(),
  },
  {
    slug: 'devis-vs-facture-difference',
    title: 'Devis vs Facture : quelles differences ? Guide complet 2026',
    excerpt: 'Devis ou facture : quand utiliser l\'un ou l\'autre ? Valeur juridique, mentions obligatoires, delais et conseils pratiques pour les freelances et auto-entrepreneurs.',
    date: '2026-11-03',
    readTime: 7,
    category: 'Guides',
    keywords: ['devis vs facture', 'difference devis facture', 'devis freelance', 'facture devis obligation'],
    image: '/blog/devis-vs-facture-difference.svg',
    content: `
<h2>Devis et facture : deux documents distincts avec des roles differents</h2>
<p>Beaucoup de freelances et d'auto-entrepreneurs confondent devis et facture, ou n'utilisent pas l'un des deux de facon systematique. Pourtant, ces deux documents ont des roles juridiques et commerciaux bien distincts. Voici tout ce que vous devez savoir.</p>

<h2>Qu'est-ce qu'un devis ?</h2>
<p>Un devis est un document commercial qui formalise une <strong>offre de prestation avant son execution</strong>. Il engage le prestataire sur les conditions qu'il propose : prix, delais, description des travaux. Une fois signe par le client, le devis devient un <strong>contrat juridiquement contraignant</strong>.</p>
<p>Le devis doit contenir :</p>
<ul>
<li>La date d'emission et la duree de validite de l'offre</li>
<li>L'identite du prestataire et du client</li>
<li>La description precise des prestations</li>
<li>Le prix unitaire HT et le montant total TTC</li>
<li>Les conditions de paiement</li>
<li>La mention "Bon pour accord" avec signature du client</li>
</ul>

<h2>Qu'est-ce qu'une facture ?</h2>
<p>Une facture est un document comptable emis <strong>apres la realisation de la prestation</strong>. Elle constitue la demande de paiement officielle et a une valeur juridique importante : elle sert de preuve de la transaction et doit etre conservee pendant 10 ans.</p>
<p>En France, l'emission d'une facture est <strong>obligatoire</strong> pour toute prestation entre professionnels. Les <a href="/blog/mentions-obligatoires-facture-france">mentions obligatoires</a> sont strictement definies par la loi.</p>

<h2>Devis vs Facture : le tableau comparatif</h2>
<p><strong>Devis :</strong> document avant prestation, valeur contractuelle apres signature, non obligatoire (sauf secteurs specifiques), pas de valeur comptable</p>
<p><strong>Facture :</strong> document apres prestation, valeur juridique immediate, obligatoire entre professionnels, document comptable officiel</p>

<h2>Quand le devis est-il obligatoire ?</h2>
<p>Le devis n'est pas systematiquement obligatoire, mais il l'est dans certains secteurs :</p>
<ul>
<li>Travaux de batiment et artisanat (au-dessus de 150 EUR TTC)</li>
<li>Demenagement</li>
<li>Reparation d'appareils electromenagers</li>
<li>Certaines prestations de service a la personne</li>
</ul>
<p>Pour les freelances en dehors de ces secteurs, le devis reste fortement recommande pour toute mission superieure a quelques centaines d'euros.</p>

<h2>La facture d'acompte : un cas particulier</h2>
<p>Lorsque vous demandez un acompte avant de demarrer une mission, vous devez emettre une <strong>facture d'acompte</strong> (et non un devis). Cette facture partielle sera deduite de la facture finale. Le devis ne peut pas servir a demander un paiement. Mentions, TVA et exemple chiffre : <a href="/blog/facture-acompte-auto-entrepreneur">facture d'acompte pour un auto-entrepreneur</a>.</p>

<h2>Comment gerer devis et factures facilement ?</h2>
<p>Les logiciels de facturation comme <a href="/blog/freebe-avis-test-complet">Freebe</a> ou <a href="/blog/indy-avis-test-complet">Indy</a> permettent de transformer un devis accepte en facture en un clic, sans ressaisie. C'est un gain de temps considerable et cela evite les erreurs de copier-coller.</p>
<p>Comparez les meilleures solutions dans notre <a href="/comparatif">comparatif des logiciels de facturation</a>.</p>

<h2>FAQ : devis et factures</h2>
<p><strong>Un devis signe a-t-il la meme valeur qu'un contrat ?</strong> Oui, un devis signe par les deux parties vaut contrat. Il engage le prestataire a realiser la prestation aux conditions decrites et le client a payer le montant convenu.</p>
<p><strong>Peut-on modifier un devis apres signature ?</strong> Toute modification doit faire l'objet d'un avenant signe par les deux parties. Une modification unilaterale n'est pas valable.</p>
<p><strong>Combien de temps conserver les devis et factures ?</strong> Les factures doivent etre conservees 10 ans. Les devis sont soumis au delai de prescription commerciale, generalement 5 ans.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-artisan',
    title: 'Meilleur Logiciel de Facturation pour Artisan 2026 : comparatif',
    excerpt: 'Quel logiciel de facturation choisir quand on est artisan ? Plombier, electricien, menuisier... notre comparatif des meilleures solutions adaptees aux metiers du batiment.',
    date: '2026-11-04',
    readTime: 8,
    category: 'Guides',
    keywords: ['logiciel facturation artisan', 'facturation artisan batiment', 'devis facture artisan', 'logiciel devis artisan'],
    image: '/blog/logiciel-facturation-artisan.svg',
    content: `
<h2>Les besoins specifiques des artisans en matiere de facturation</h2>
<p>Un artisan - plombier, electricien, menuisier, maconnerie - a des besoins de facturation tres differents d'un freelance en SSII. Les specificites : devis obligatoires au-dessus de 150 EUR, facturation de main-d'oeuvre et de materiaux, gestion des acomptes, situations de travaux pour les chantiers longs, et conformite aux obligations du batiment.</p>

<h2>Criteres de selection pour un artisan</h2>
<p>Avant de choisir un logiciel, voici les criteres essentiels pour un artisan :</p>
<ul>
<li><strong>Devis rapide sur chantier</strong> : possibilite de creer un devis depuis le smartphone directement chez le client</li>
<li><strong>Catalogue de produits et materiaux</strong> : base de donnees des references avec prix unitaires et marges</li>
<li><strong>Gestion des situations de travaux</strong> : pour les chantiers en plusieurs phases</li>
<li><strong>Calcul automatique TVA</strong> : notamment la TVA a taux reduit (10%) pour les travaux de renovation</li>
<li><strong>Mentions legales batiment</strong> : assurance RCP, numeros de certification RGE si applicable</li>
<li><strong>Suivi des paiements</strong> : acomptes, solde, relances</li>
</ul>

<h2>Les meilleurs logiciels de facturation pour artisans</h2>
<p>Parmi les solutions que nous avons testees, voici notre selection pour les artisans :</p>

<p><strong>Pennylane</strong> : tres complet, gere la comptabilite, les factures, les devis et s'integre avec de nombreux secteurs. Ideal pour les artisans avec une activite importante. Disponible via notre <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">lien affilie</a>. Notre avis complet dans le <a href="/blog/pennylane-avis-test-complet">test Pennylane</a>.</p>

<p><strong>Indy</strong> : excellent pour les auto-entrepreneurs artisans, avec une gestion URSSAF integree. Parfait si votre activite est en micro-entreprise. Testez-le via notre <a href="https://www.indy.fr/?ae=2183">lien partenaire</a>.</p>

<p><strong>Freebe</strong> : moins oriente batiment, mais tres bon pour les artisans qui facturent a l'heure (plombier en regie, electricien depannage). Essai via notre <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">lien affilie Freebe</a>.</p>

<h2>La TVA dans le batiment : un point crucial</h2>
<p>Les artisans du batiment doivent maitrisier les differents taux de TVA applicables :</p>
<ul>
<li><strong>20%</strong> : taux normal, applicable aux constructions neuves et certains travaux</li>
<li><strong>10%</strong> : taux intermediaire, applicable aux travaux de renovation sur logements de plus de 2 ans</li>
<li><strong>5,5%</strong> : taux reduit, applicable aux travaux d'amelioration energetique (isolation, chaudiere a condensation...)</li>
</ul>
<p>Un bon logiciel de facturation artisan doit permettre de mixer ces taux sur une meme facture.</p>

<h2>Le devis dans le batiment : obligations specifiques</h2>
<p>Pour les artisans, le devis est obligatoire au-dessus de 150 EUR TTC. Il doit mentionner :</p>
<ul>
<li>La date de debut des travaux et la duree d'execution estimee</li>
<li>Le detail des materiaux et leur origine</li>
<li>La distinction entre le cout de la main-d'oeuvre et le cout des materiaux</li>
<li>Les certifications et assurances du professionnel</li>
</ul>
<p>Consultez notre guide sur les <a href="/blog/mentions-obligatoires-facture-france">mentions obligatoires sur les factures</a> pour plus de details.</p>

<h2>Facturation electronique 2026 : les artisans sont-ils concernes ?</h2>
<p>Oui, l'obligation de facturation electronique s'appliquera progressivement a tous les professionnels, y compris les artisans. A partir de 2026, toutes les factures entre professionnels devront transiter par des plateformes agreees. Notre <a href="/blog/facturation-electronique-2026-guide">guide sur la facturation electronique 2026</a> vous explique ce qui change et comment vous preparer.</p>

<h2>Notre recommandation pour les artisans</h2>
<p>Pour la majorite des artisans en auto-entreprise ou micro-entreprise, <strong>Indy</strong> est le meilleur choix rapport qualite/prix : gratuit en plan de base, tres simple et avec la gestion URSSAF integree. Pour les artisans avec une structure plus importante (SARL, EURL, EI classique), <strong>Pennylane</strong> offre plus de profondeur comptable. Consultez notre <a href="/comparatif">comparatif complet</a> pour choisir.</p>
    `.trim(),
  },
  {
    slug: 'tva-auto-entrepreneur-guide',
    title: 'TVA Auto-Entrepreneur 2026 : tout comprendre en 5 minutes',
    excerpt: 'TVA et auto-entrepreneur : franchise en base, seuils 2026, depassement, facturation... Notre guide clair pour savoir si vous etes concerne et comment gerer la TVA.',
    date: '2026-11-05',
    readTime: 7,
    category: 'Juridique',
    keywords: ['tva auto entrepreneur', 'franchise tva auto entrepreneur', 'seuil tva micro entreprise', 'tva freelance'],
    image: '/blog/tva-auto-entrepreneur-guide.svg',
    content: `
<h2>TVA et auto-entrepreneur : la franchise en base par defaut</h2>
<p>En France, les auto-entrepreneurs beneficient par defaut de la <strong>franchise en base de TVA</strong>. Concretement, cela signifie que vous n'avez pas a collecter la TVA sur vos ventes, et que vous ne pouvez pas non plus la recuperer sur vos achats. Vos factures indiquent la mention "TVA non applicable - article 293 B du CGI".</p>
<p>C'est une simplification administrative importante, mais elle n'est pas definitive : des que vous depassez certains seuils de chiffre d'affaires, vous devenez assujetti a la TVA. Si vous facturez la TVA, un acompte la rend exigible des l'encaissement : voir <a href="/blog/facture-acompte-auto-entrepreneur">facture d'acompte et TVA</a>.</p>

<h2>Les seuils de TVA pour les auto-entrepreneurs en 2026</h2>
<p>Les seuils de la franchise en base de TVA sont les suivants en 2026 :</p>
<ul>
<li><strong>Prestations de services et professions liberales</strong> : 37 500 EUR de CA annuel (seuil de base) et 41 250 EUR (seuil majore)</li>
<li><strong>Commerce et vente de marchandises</strong> : 85 000 EUR de CA annuel (seuil de base) et 93 500 EUR (seuil majore)</li>
<li><strong>Avocats, auteurs, artistes-interpretes</strong> : seuils specifiques de 50 000 EUR et 55 000 EUR</li>
</ul>
<p>Attention : ces seuils sont proratises si vous n'etes pas auto-entrepreneur sur toute l'annee.</p>

<h2>Comment fonctionne le depassement de seuil ?</h2>
<p>Si vous depassez le seuil de base mais restez sous le seuil majore :</p>
<ul>
<li>La premiere annee du depassement, vous conservez la franchise en base</li>
<li>L'annee suivante, vous devenez assujetti a la TVA</li>
</ul>
<p>Si vous depassez directement le seuil majore, vous devenez assujetti a la TVA <strong>des le premier jour du mois de depassement</strong>. C'est un changement immediat qui necessite d'agir rapidement.</p>

<h2>Quelles obligations en cas d'assujettissement a la TVA ?</h2>
<p>Une fois assujetti a la TVA, vous devez :</p>
<ul>
<li>Modifier vos factures pour faire apparaitre la TVA (taux et montant)</li>
<li>Deposer des declarations de TVA periodiques (mensuelle, trimestrielle ou annuelle selon votre regime)</li>
<li>Payer la TVA collectee aupres de l'administration fiscale</li>
<li>Conserver le droit de recuperer la TVA sur vos achats professionnels</li>
</ul>
<p>Un logiciel comme <a href="/blog/indy-avis-test-complet">Indy</a> ou <a href="/blog/pennylane-avis-test-complet">Pennylane</a> peut automatiser la preparation de vos declarations de TVA et reduire considerablement ce travail administratif.</p>
<p>Au 1er janvier 2027, le regime simplifie de TVA est supprime : les entreprises qui deposaient la declaration annuelle CA12 passent a la CA3, trimestrielle par defaut. Le calendrier et les entreprises concernees sont detailles dans <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin du regime simplifie de TVA</a>, et le remplissage dans <a href="/blog/declaration-ca3-comment-la-remplir">la declaration CA3, ligne par ligne</a>. Les auto-entrepreneurs en franchise en base ne sont pas concernes.</p>

<h2>Peut-on opter volontairement pour la TVA ?</h2>
<p>Oui, un auto-entrepreneur peut choisir de devenir assujetti a la TVA volontairement, meme sans depasser les seuils. Cela peut etre interessant si vos clients sont eux-memes assujettis (entreprises) et si vous avez des achats importants sur lesquels recuperer la TVA.</p>
<p>En revanche, si vous vendez principalement a des particuliers (BtoC), la franchise en base est generalement plus avantageuse : vos prix sont plus competitifs sans TVA.</p>

<h2>TVA et facturation electronique 2026</h2>
<p>La reforme de la facturation electronique obligatoire va egalement impacter les auto-entrepreneurs assujettis a la TVA. A partir de 2026, leurs factures devront transiter par des plateformes agreees (PDP). Notre <a href="/blog/facturation-electronique-2026-guide">guide sur la facturation electronique 2026</a> vous explique les etapes a suivre.</p>

<h2>Nos outils recommandes pour gerer la TVA</h2>
<p>Si vous devenez assujetti a la TVA, un logiciel adapte devient indispensable. Voici nos recommandations :</p>
<ul>
<li><a href="/blog/indy-avis-test-complet"><strong>Indy</strong></a> : ideal pour les auto-entrepreneurs, avec gestion URSSAF et TVA integrees</li>
<li><a href="/blog/pennylane-avis-test-complet"><strong>Pennylane</strong></a> : solution complete pour une gestion plus avancee</li>
<li><a href="/blog/freebe-avis-test-complet"><strong>Freebe</strong></a> : excellent pour les prestations de services avec suivi de temps</li>
</ul>
<p>Comparez toutes les solutions dans notre <a href="/comparatif">comparatif des logiciels de facturation</a>.</p>

<h2>FAQ : TVA et auto-entrepreneur</h2>
<p><strong>Un auto-entrepreneur doit-il indiquer la TVA sur ses factures ?</strong> Non, tant qu'il beneficie de la franchise en base, il doit indiquer la mention "TVA non applicable - art. 293 B du CGI" et ne pas faire figurer de TVA.</p>
<p><strong>Que se passe-t-il si j'oublie de mentionner "TVA non applicable" ?</strong> L'oubli de cette mention n'entraine pas de sanction systematique, mais peut creer de la confusion. En cas de controle, l'administration pourrait considerer que vous avez collecte de la TVA implicitement.</p>
<p><strong>Peut-on repasser en franchise en base apres avoir ete assujetti ?</strong> Oui, si votre CA repasse sous les seuils, vous pouvez redevenir beneficiaire de la franchise l'annee suivante. Mais attention aux demarches administratives necessaires.</p>
    `.trim(),
  },
  {
    slug: 'relance-facture-impayee-modele',
    title: 'Relance Facture Impayee : Modeles de Lettres + Guide Complet 2026',
    excerpt: 'Facture impayee ? Decouvrez comment relancer efficacement vos clients avec nos modeles de lettres de relance (amiable et mise en demeure), les delais legaux et les recours juridiques disponibles.',
    date: '2026-11-08',
    readTime: 9,
    category: 'Juridique',
    keywords: ['relance facture impayee', 'modele lettre relance facture', 'mise en demeure facture', 'facture non payee recours', 'recouvrement creance freelance'],
    image: '/blog/relance-facture-impayee-modele.svg',
    content: `
<h2>Facture impayee : que faire et dans quel ordre ?</h2>
<p>Un client qui ne paie pas, c'est malheureusement une situation que presque tous les freelances et independants connaissent. La bonne nouvelle : il existe une procedure claire, en 4 etapes, qui permet de recuperer votre argent dans la grande majorite des cas -- sans passer par la case tribunal.</p>
<p>Voici le processus recommande, du plus simple au plus contraignant :</p>
<ol>
<li><strong>Relance amiable par email ou telephone</strong> (des le lendemain de l'echeance)</li>
<li><strong>Lettre de relance formelle</strong> (sous 7 a 15 jours)</li>
<li><strong>Mise en demeure</strong> (sous 30 jours)</li>
<li><strong>Recours juridique</strong> : injonction de payer ou tribunal</li>
</ol>
<p>Dans 80 % des cas, la relance amiable suffit. Le client a oublie, ou son service comptable a mis votre facture de cote. Un rappel poli et rapide regle le probleme sans friction.</p>

<h2>Modele de premier email de relance (amiable)</h2>
<p>A envoyer des le lendemain du depassement de l'echeance :</p>
<blockquote>
Objet : Rappel - Facture n[NUMERO] du [DATE] - [MONTANT]<br><br>
Bonjour [Prenom],<br><br>
Je me permets de vous contacter au sujet de la facture n[NUMERO] d'un montant de [MONTANT] TTC, dont l'echeance etait fixee au [DATE ECHEANCE].<br><br>
Sauf erreur de ma part, je n'ai pas encore recu le reglement de cette facture. Pourriez-vous me confirmer que tout est en ordre de votre cote, ou m'indiquer si vous avez besoin d'un document complementaire ?<br><br>
Je reste disponible pour toute question.<br><br>
Cordialement,<br>
[Votre nom]
</blockquote>
<p><strong>Conseil :</strong> joignez systematiquement la facture en PDF en piece jointe. Parfois, la facture originale a ete perdue ou mal archivee.</p>

<h2>Modele de lettre de relance formelle (2e relance)</h2>
<p>Si pas de reponse sous 7 a 10 jours, passez a une relance plus formelle :</p>
<blockquote>
Objet : 2e relance - Facture impayee n[NUMERO] - Urgent<br><br>
Bonjour [Prenom],<br><br>
Malgre mon message du [DATE 1ERE RELANCE], je n'ai toujours pas recu le reglement de la facture n[NUMERO] d'un montant de [MONTANT] TTC, echeance depassee depuis [NOMBRE] jours.<br><br>
Je vous demande de bien vouloir proceder au virement dans les meilleurs delais, et au plus tard sous <strong>8 jours</strong>, sur le compte bancaire indique sur la facture (IBAN : [IBAN]).<br><br>
Passes ce delai, je me verrai contraint d'engager les demarches de recouvrement prevues par la loi, ce que je souhaite eviter.<br><br>
Cordialement,<br>
[Votre nom]
</blockquote>

<h2>La mise en demeure : cadre legal et modele</h2>
<p>La <strong>mise en demeure</strong> est une etape cle : c'est un document officiel qui constitue la preuve que vous avez formellement demande le paiement. Elle est necessaire avant tout recours judiciaire, et elle fait souvent effet immediat.</p>
<p>Envoyez-la en <strong>lettre recommandee avec accuse de reception</strong> (LRAR), ou par email avec accusé de lecture. Elle doit contenir :</p>
<ul>
<li>Vos coordonnees completes et celles du debiteur</li>
<li>Le numero et la date de la facture</li>
<li>Le montant exact TTC</li>
<li>Un delai de paiement (generalement 8 ou 15 jours)</li>
<li>La mention des penalites de retard applicables</li>
<li>L'avertissement d'un recours judiciaire en cas de non-paiement</li>
</ul>
<blockquote>
Madame, Monsieur,<br><br>
Par la presente, je vous mets en demeure de regler la somme de [MONTANT] TTC correspondant a la facture n[NUMERO] du [DATE], dont le reglement etait attendu au [DATE ECHEANCE].<br><br>
En application de l'article L. 441-10 du Code de commerce, des penalites de retard sont dues depuis la date d'echeance, au taux de [TAUX : 3 fois le taux d'interet legal, soit environ 12 % en 2026], soit [MONTANT PENALITES] a ce jour.<br><br>
Je vous demande de proceder au reglement integral, penalites comprises, dans un delai de <strong>15 jours</strong> a compter de la reception de ce courrier.<br><br>
A defaut, je me verrai contraint d'engager une procedure judiciaire d'injonction de payer sans autre avertissement.<br><br>
[Votre nom, date, signature]
</blockquote>

<h2>Penalites de retard : vos droits</h2>
<p>La loi est claire : des le premier jour de retard, vous avez le droit de facturer des <strong>penalites de retard</strong>. Elles sont dues automatiquement, sans rappel prealable.</p>
<ul>
<li><strong>Taux minimal legal</strong> : 3 fois le taux d'interet legal BCE (environ 10 a 12 % en 2026)</li>
<li><strong>Indemnite forfaitaire</strong> : 40 EUR par facture impayee (pour les professionnels)</li>
<li><strong>Frais de recouvrement</strong> : si vos frais reels depassent 40 EUR, vous pouvez demander le remboursement sur justificatifs</li>
</ul>
<p>Ces penalites doivent figurer dans vos CGV et dans les mentions obligatoires de votre facture. Un bon logiciel de facturation les calcule automatiquement.</p>

<h2>Recours judiciaires : injonction de payer</h2>
<p>Si toutes les relances echouent, vous pouvez saisir le tribunal. La procedure la plus simple pour les creances certaines est l'<strong>injonction de payer</strong> :</p>
<ul>
<li><strong>Devant le tribunal de commerce</strong> : pour les creances entre professionnels (B2B)</li>
<li><strong>Devant le tribunal judiciaire</strong> : pour les creances B2C ou mixtes</li>
<li><strong>Proceduralement</strong> : vous deposez une requete + copies de la facture et des relances. Le juge rend une ordonnance en quelques semaines.</li>
<li><strong>Seuil simplifie</strong> : pour les montants inferieurs a 5 000 EUR, la procedure en ligne INJONCTION.fr est possible</li>
</ul>
<p>En cas de succes, le juge rend une ordonnance que vous faites signifier par huissier. Si le debiteur ne conteste pas sous 30 jours, la creance est executoire.</p>

<h2>Logiciel de facturation : la prevention</h2>
<p>La meilleure relance est celle que vous n'avez pas a ecrire. Un bon logiciel de facturation comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a>, <a href="https://www.indy.fr/?ae=2183">Indy</a> ou <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> vous permet de :</p>
<ul>
<li>Configurer des <strong>relances automatiques</strong> par email a J+1, J+7, J+15</li>
<li>Suivre le statut de chaque facture en temps reel (brouillon, envoyee, en retard, payee)</li>
<li>Calculer automatiquement les penalites de retard</li>
<li>Conserver toutes les preuves d'envoi en cas de litige</li>
</ul>
<p>Voir notre comparatif : <a href="/comparatif">meilleur logiciel de facturation freelance 2026</a>.</p>

<p><strong>Combien de temps avant de relancer un client ?</strong> Des le lendemain de l'echeance. Plus vous attendez, plus le recouvrement est difficile. La relance le jour meme ou le lendemain est largement preferable a l'attendre "quelques jours".</p>
<p><strong>Peut-on facturer des penalites a un particulier ?</strong> Les penalites de retard legales (article L. 441-10) ne s'appliquent qu'aux relations B2B. Pour les particuliers, les penalites doivent etre prevues contractuellement dans un contrat signe.</p>
<p><strong>La mise en demeure doit-elle etre un courrier recommande ?</strong> Recommande, oui -- c'est la forme la plus solide juridiquement. Mais un email avec accusé de lecture, ou une lettre remise en main propre avec signature, constituent aussi des preuves recevables.</p>
    `.trim(),
  },
  {
    slug: 'cotisations-sociales-freelance-guide',
    title: 'Cotisations Sociales Freelance 2026 : Taux, Calcul et Optimisation',
    excerpt: 'Comprendre les cotisations sociales quand on est freelance : taux par statut (micro-entreprise, SASU, EURL), assiette de calcul, protection sociale, et strategies legales pour optimiser vos charges.',
    date: '2026-11-10',
    readTime: 10,
    category: 'Comptabilite',
    keywords: ['cotisations sociales freelance', 'charges sociales independant', 'taux cotisations micro entrepreneur', 'protection sociale freelance', 'optimiser charges freelance'],
    image: '/blog/cotisations-sociales-freelance-guide.svg',
    content: `
<h2>Pourquoi les cotisations sociales sont la principale charge des freelances</h2>
<p>Pour un freelance en France, les <strong>cotisations sociales representent generalement 20 a 45 % du revenu brut</strong>, selon le statut choisi. C'est de loin le poste de charge le plus important, bien avant les impots sur le revenu. Comprendre comment elles sont calculees, et comment les optimiser legalement, est donc essentiel pour maximiser votre revenu net.</p>

<h2>Taux de cotisations sociales par statut en 2026</h2>
<p>Les taux varient considerablement selon votre statut juridique :</p>

<h3>Micro-entrepreneur (auto-entrepreneur)</h3>
<p>Le micro-entrepreneur paie ses cotisations sociales sous forme d'un <strong>prelevement forfaitaire sur le chiffre d'affaires</strong>, sans tenir compte des charges reelles :</p>
<ul>
<li><strong>Vente de marchandises</strong> : 12,3 % du CA</li>
<li><strong>Prestations de services BIC</strong> : 21,2 % du CA</li>
<li><strong>Prestations de services BNC (liberaux)</strong> : 21,1 % du CA</li>
<li><strong>Activites liberales CIPAV</strong> : 21,2 % du CA</li>
</ul>
<p>Avantage : si vous ne faites pas de CA, vous ne payez rien. Inconvenient : vous payez sur le CA brut, pas sur le benefice.</p>

<h3>Entreprise individuelle (regime reel)</h3>
<p>Sous le regime reel, les cotisations TNS (Travailleur Non Salarie) sont calculees sur le <strong>benefice net</strong>. Le taux global tourne autour de <strong>40 a 45 % du benefice</strong>, incluant :</p>
<ul>
<li>Assurance maladie-maternite : 7,2 % (avec un plancher)</li>
<li>Retraite de base : 17,75 %</li>
<li>Retraite complementaire : 7 %</li>
<li>Formation professionnelle : 0,1 %</li>
<li>Invalidite-deces : 1,3 %</li>
</ul>

<h3>EURL (gerant majoritaire)</h3>
<p>Le gerant majoritaire d'une EURL est assimile a un TNS. Il paie des cotisations sur sa <strong>remuneration de gerance + une quote-part des dividendes</strong> (la fraction depassant 10 % du capital social). C'est un point souvent meconnu : distribuer des dividendes en EURL ne permet pas d'echapper totalement aux cotisations sociales.</p>
<p>Taux global : <strong>35 a 45 % de la remuneration nette</strong>.</p>

<h3>SASU (president)</h3>
<p>Le president de SASU est assimile-salarie. Il beneficie du regime general de la Securite Sociale, qui offre une meilleure couverture (surtout pour la retraite), mais est plus couteux :</p>
<ul>
<li>Cotisations salariales : environ 22 % du salaire brut</li>
<li>Cotisations patronales : environ 42 to 45 % du salaire brut</li>
<li>Cout total pour l'entreprise : 100 EUR de salaire net = environ 210 EUR de cout total</li>
</ul>
<p>En SASU, les dividendes ne sont pas soumis aux cotisations sociales (contrairement a l'EURL). C'est pourquoi de nombreux freelances optent pour la SASU avec une remuneration faible et des dividendes eleves -- au prix d'une moins bonne couverture retraite.</p>

<h2>Protection sociale : ce que vous obtenez en echange</h2>
<p>Les cotisations financent votre protection sociale. Voici ce que vous obtenez selon votre statut :</p>
<ul>
<li><strong>Assurance maladie</strong> : similaire pour tous les statuts, remboursement des soins</li>
<li><strong>Retraite</strong> : TNS accumule moins de points qu'un assimile-salarie a cotisation equivalente</li>
<li><strong>Prevoyance</strong> : TNS moins bien couvert en cas d'arret maladie (delai de carence de 90 jours pour la SSI)</li>
<li><strong>Maternite/Paternite</strong> : indemnites plus faibles pour les TNS que pour les assimiles-salaries</li>
</ul>
<p>Pour compenser les lacunes de la protection TNS, de nombreux independants souscrivent une <strong>prevoyance complementaire Madelin</strong>, dont les cotisations sont deductibles du benefice imposable.</p>

<h2>Strategies legales pour optimiser vos charges sociales</h2>
<p>Quelques pistes a explorer avec votre expert-comptable :</p>
<ul>
<li><strong>Choisir le bon statut</strong> : SASU vs EURL, les calculs changent tout selon votre CA et votre situation</li>
<li><strong>Madelin et PER</strong> : les contrats de prevoyance et les versements sur un Plan d'Epargne Retraite sont deductibles du revenu imposable</li>
<li><strong>Exoneration ACRE</strong> : la premiere annee, les nouvelles entreprises beneficient d'une reduction de cotisations (ACRE). En micro-entreprise, les taux sont reduits de 50 % pendant 12 mois.</li>
<li><strong>Pilotage de la remuneration en SASU</strong> : adapter le niveau de salaire et de dividendes selon vos besoins de couverture sociale et votre tranche marginale d'imposition</li>
<li><strong>Frais professionnels en societe</strong> : les frais rembourses par votre societe (note de frais) ne sont pas soumis aux cotisations sociales</li>
</ul>

<h2>Suivre ses cotisations avec un logiciel de facturation</h2>
<p>Pour piloter efficacement vos finances en freelance, vous avez besoin d'un outil qui integre la dimension fiscale et sociale. Des logiciels comme <a href="https://www.indy.fr/?ae=2183">Indy</a> calculent automatiquement vos provisions pour cotisations URSSAF et vous alertent sur vos obligations declaratives. <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> va plus loin avec une vision comptable complete.</p>
<p>Voir notre comparatif : <a href="/comparatif/indy-vs-pennylane">Indy vs Pennylane</a> et notre guide <a href="/blog/facturation-urssaf-logiciel">logiciel facturation et URSSAF</a>.</p>

<p><strong>Peut-on reduire ses cotisations sociales legalement ?</strong> Oui, plusieurs dispositifs existent : choix du statut, prevoyance Madelin, exoneration ACRE en debut d'activite, arbitrage remuneration/dividendes en SASU. Toujours avec l'aide d'un comptable.</p>
<p><strong>Quand paie-t-on ses cotisations en micro-entreprise ?</strong> Vous pouvez choisir de declarer et payer mensuellement ou trimestriellement sur le portail autoentrepreneur.urssaf.fr. Le paiement se fait sur la declaration de CA.</p>
<p><strong>Que se passe-t-il si on ne paie pas ses cotisations ?</strong> L'URSSAF peut proceder au recouvrement force, avec majorations de retard (5 %) et penalites. En cas de difficulte, il vaut mieux contacter l'URSSAF pour demander un echelonnement.</p>
    `.trim(),
  },
  {
    slug: 'sellsy-avis-test-complet',
    title: 'Sellsy 2026 : Avis et Test Complet (CRM + Facturation PME)',
    excerpt: 'Sellsy avis 2026 : notre test apres 30 jours. Tarifs Starter/Growth/Business, CRM natif, facturation electronique PDP, gestion de projets. Pour quelle PME ?',
    date: '2026-11-06',
    readTime: 13,
    category: 'Avis logiciels',
    keywords: ['sellsy avis', 'sellsy test', 'sellsy crm facturation', 'logiciel gestion pme', 'sellsy tarif', 'sellsy avis 2026', 'sellsy vs pennylane'],
    image: '/blog/sellsy-avis-test-complet.svg',
    metaDescription: 'Sellsy avis 2026 : test complet du logiciel CRM + facturation PME. Tarifs (39 a 129 EUR/mois), fonctionnalites, comparatif Pennylane, pour qui c\'est fait ?',
    content: `
<h2>Sellsy en bref : notre verdict 2026</h2>
<div style="background:#fdf4ff;border-left:4px solid #a855f7;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,3/5</p>
  <p style="margin:0.5rem 0 0;color:#7c3aed;">La meilleure solution francaise CRM + facturation pour les PME de 5 a 100 personnes. CRM natif excellent, PDP agreeee facturation electronique 2026. Prix eleve mais ROI justifie pour les equipes commerciales.</p>
</div>

<h2>Presentation de Sellsy</h2>
<p>Sellsy est une plateforme francaise de gestion d'entreprise qui integre CRM, facturation, comptabilite et gestion de projets dans une seule solution. Fondee en 2009 a La Rochelle, c'est l'une des rares solutions 100% francaises a couvrir autant de fonctionnalites pour les PME. Sellsy compte plus de 7 000 entreprises clientes et est reconnu comme l'une des meilleures alternatives francaises a Salesforce + Quickbooks.</p>
<p>Sellsy se distingue radicalement des outils comme Pennylane, Indy ou Freebe : ce n'est pas un logiciel de facturation pour freelances, c'est une suite de gestion pour equipes avec un vrai CRM natif.</p>

<h2>Tarifs Sellsy 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Starter</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#a855f7;">39 EUR/mois</td>
      <td style="padding:9px 14px;">1 user, CRM de base, facturation, devis, 5 Go stockage</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Growth</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#a855f7;">69 EUR/mois</td>
      <td style="padding:9px 14px;">2 users, pipeline CRM avance, automatisations, relances auto, paiement en ligne</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Business</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#a855f7;">129 EUR/mois</td>
      <td style="padding:9px 14px;">5 users, comptabilite avancee, gestion projets + temps, facturation electronique PDP</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Enterprise</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;">Sur devis</td>
      <td style="padding:9px 14px;">Users illimites, SLA dedie, intégrations sur mesure, support prioritaire</td>
    </tr>
  </tbody>
</table>
</div>
<p>Chaque utilisateur supplementaire coute entre 15 et 25 EUR/mois selon le plan. Pour une equipe de 5 sur Business : environ 200-250 EUR/mois TTC.</p>

<h2>Fonctionnalites en detail</h2>
<h3>CRM natif complet</h3>
<p>C'est LA differentiation de Sellsy. Le CRM integre couvre : pipeline de vente visuel (Kanban ou liste), scoring des leads, suivi des contacts et entreprises, historique complet des interactions (emails, appels, reunions), gestion des taches et rappels, devis integre au pipeline. Un devis cree depuis le CRM se transforme en facture en un clic, et le paiement est automatiquement rapproche. Pour une PME avec une equipe commerciale de 2 a 10 personnes, c'est un gain de temps considerable par rapport a un CRM separe (HubSpot) couple a un logiciel de facturation.</p>

<h3>Facturation et comptabilite</h3>
<p>Facturation au niveau des meilleurs du marche : factures recurrentes, acomptes, avoirs, relances automatiques, paiement en ligne integre (carte Visa/Mastercard, virement SEPA). Sellsy est PDP agreee DGFiP pour la facturation electronique 2026 : conforme Factur-X, e-reporting, et archivage legal 10 ans. La comptabilite integree permet l'export grand livre, balance des comptes et bilan simplifie. Pour une comptabilite complete avec un EC, Sellsy se connecte nativement a Pennylane, Sage et aux grands cabinets.</p>

<h3>Gestion de projets et suivi du temps</h3>
<p>Pour les agences, cabinets de conseil et ESN, Sellsy propose la gestion de projets complete : taches, sous-taches, Gantt, budget projet, suivi du temps passe (timesheets), facturation au temps reel (time-to-bill). C'est l'une des seules solutions francaises a offrir ce niveau d'integration projet + facturation dans un meme outil. Comparable a des outils comme Productive.io mais en tout-en-un.</p>

<h3>Automatisations et workflows</h3>
<p>Sur Growth et Business, Sellsy permet de creer des automatisations : envoi automatique d'un devis quand un deal passe au stade "Proposition", relance par email si une facture n'est pas payee sous X jours, notification Slack quand un nouveau lead est cree, etc. Les templates de workflow pre-configures couvrent 80% des cas d'usage PME.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>CRM + facturation vraiment integres</strong> : zero friction entre pipeline commercial et gestion financiere</li>
<li><strong>100% francais</strong> : RGPD natif, support en francais, mentions legales pre-remplies</li>
<li><strong>PDP agreee facturation electronique 2026</strong> : parmi les premiers certifies</li>
<li><strong>Gestion projets + temps</strong> : rare sur le marche des suites francaises</li>
<li><strong>Automatisations puissantes</strong> : economisent 2-3h par semaine en saisie</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Prix eleve</strong> : a partir de 39 EUR/user, les freelances solo ne sont pas la cible</li>
<li><strong>Courbe d'apprentissage</strong> : l'interface est riche mais necessite 1-2 semaines de prise en main</li>
<li><strong>Overkill pour les solos</strong> : si vous etes seul sans equipe commerciale, Pennylane ou Indy sont plus adaptes</li>
<li><strong>App mobile moins aboutie</strong> : l'experience desktop est meilleure qu'en mobile</li>
</ul>

<h2>Pour qui Sellsy est-il ideal ?</h2>
<ul>
<li><strong>PME de 5 a 100 personnes avec equipe commerciale</strong> : le CRM natif justifie le prix</li>
<li><strong>Agences, cabinets de conseil, ESN</strong> : gestion projets + temps + facturation en un outil</li>
<li><strong>Entreprises B2B avec cycles de vente longs</strong> : le pipeline CRM + relances est tres efficace</li>
<li><strong>TPE en forte croissance</strong> qui veulent eviter le patchwork CRM separee + logiciel de facturation</li>
</ul>
<p>Pour les freelances et auto-entrepreneurs solo, tournez-vous vers <a href="/blog/freebe-avis-test-complet">Freebe</a>, <a href="/blog/indy-avis-test-complet">Indy</a> ou <a href="/blog/tiime-avis-test-complet">Tiime</a>.</p>

<h2>Comparaison Sellsy vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#a855f7;">Sellsy</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">HubSpot+PL</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">CRM natif</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui (complet)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Oui (HubSpot)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Facturation PDP 2026</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Oui (PL)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Gestion projets + temps</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Prix min (1 user)</td>
      <td style="padding:8px 12px;text-align:center;">39 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">26 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">0+26 EUR/mois</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">PME equipe commerciale</td>
      <td style="padding:8px 12px;text-align:center;">Independants + EC</td>
      <td style="padding:8px 12px;text-align:center;">PME CRM avance</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Sellsy 2026</h2>
<p><strong>Sellsy est-il certifie pour la facturation electronique 2026 ?</strong> Oui, Sellsy figure parmi les premieres PDP (Plateformes de Dematerialisation Partenaires) agreeees par la DGFiP. Compatible Factur-X, UBL et e-reporting. L'obligation de facturation electronique s'etend progressivement de 2026 a 2027 selon la taille de votre entreprise. Lisez notre <a href="/blog/facturation-electronique-2026-guide">guide complet</a>.</p>
<p><strong>Sellsy peut-il remplacer HubSpot ?</strong> Pour les PME B2B jusqu'a 50 personnes avec des besoins CRM standards, oui. Sellsy integre pipeline, contacts, automatisations et facturation dans un seul outil, ce qu'HubSpot ne fait pas sans modules payants supplementaires. Pour des besoins avances (lead scoring IA, ABM, marketing automation) HubSpot reste superieur.</p>
<p><strong>Quelle est la difference entre Sellsy et Pennylane ?</strong> Pennylane est avant tout un logiciel de facturation + comptabilite avec collaboration EC, optimise pour les independants et TPE. Sellsy ajoute un CRM complet, la gestion de projets et des automatisations, mais coute 1,5 a 3x plus cher et est moins adapte aux solos. Voir notre <a href="/comparatif">comparatif complet</a>.</p>
<p><strong>Sellsy propose-t-il un essai gratuit ?</strong> Oui, Sellsy propose un essai gratuit de 15 jours sans carte bancaire, avec acces a toutes les fonctionnalites du plan Business. C'est suffisant pour tester le CRM, la facturation et les automatisations dans votre contexte.</p>

<p>Essayez <a href="https://go.sellsy.com/landing/indirect-sellsy-partner-program?kfl_ln=gb-conseil">Sellsy gratuitement pendant 15 jours</a>, ou consultez notre <a href="/comparatif">comparatif complet</a>.</p>
<p>La <a href="/comparatif/sellsy">fiche comparatif Sellsy</a> reprend les tarifs et les limites du logiciel, à côté des autres offres du <a href="/barometre-prix">baromètre des prix</a>.</p>
    `.trim(),
  },
  {
    slug: 'finom-avis-test-complet',
    title: 'Finom 2026 : Avis Complet du Compte Pro pour Independants et PME',
    excerpt: 'Finom avis 2026 : neobanque pro avec IBAN FR, cashback jusqu\'a 3%, facturation integree. Tarifs Solo/Team/Premium, comparatif vs Shine et Qonto. Pour qui ?',
    date: '2026-11-07',
    readTime: 12,
    category: 'Avis logiciels',
    keywords: ['finom avis', 'finom compte pro', 'finom freelance', 'finom pme', 'finom tarif', 'finom avis 2026', 'finom vs shine', 'finom cashback'],
    image: '/blog/finom-avis-test-complet.svg',
    metaDescription: 'Finom avis 2026 : test complet de la neobanque pro. Cashback 3%, IBAN FR, facturation integree. Tarifs (14-34 EUR/mois), comparatif Shine vs Qonto.',
    content: `
<h2>Finom en bref : notre verdict 2026</h2>
<div style="background:#fdf4ff;border-left:4px solid #0ea5e9;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,1/5</p>
  <p style="margin:0.5rem 0 0;color:#0369a1;">La neobanque pro europeenne avec le meilleur cashback du marche. IBAN FR, carte Mastercard, facturation integree et jusqu'a 3% de remboursement sur vos depenses. Ideal pour les freelances et TPE qui paient beaucoup par carte.</p>
</div>

<h2>Presentation de Finom</h2>
<p>Finom est une neobanque professionnelle europeenne fondee en 2019, qui propose un compte pro avec IBAN FR, une carte Mastercard Business et des outils de facturation integres. Sa proposition unique : du cashback sur vos depenses professionnelles, jusqu'a 3% selon le plan. Finom est regulee par la Banque de Lituanie (licence EME, passeport europeen) et operable dans toute l'UE.</p>
<p>Finom se positionne entre Shine (mise de cote auto, App Store 4,8/5) et Qonto (fonctionnalites avancees equipes) : un compte pro tout-en-un avec l'avantage distinctif du cashback, absent chez ses principaux concurrents francais.</p>

<h2>Tarifs Finom 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Plan</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Solo</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#0ea5e9;">14 EUR/mois</td>
      <td style="padding:9px 14px;">1 user, IBAN FR, carte Mastercard, facturation, cashback 0,5%</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Team</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#0ea5e9;">24 EUR/mois</td>
      <td style="padding:9px 14px;">2 users, multi-cartes, droits utilisateurs, cashback 1%, exports compta</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Premium</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#0ea5e9;">34 EUR/mois</td>
      <td style="padding:9px 14px;">Users illimites, cashback jusqu'a 3%, support prioritaire, API, intégrations avancees</td>
    </tr>
  </tbody>
</table>
</div>
<p>Premier mois offert sur tous les plans. Comparaison : Shine Freelance a 7,90 EUR/mois, Qonto Solo a 11 EUR/mois. Finom est plus cher mais le cashback peut rapidement compenser.</p>

<h2>Fonctionnalites en detail</h2>
<h3>Compte bancaire pro avec IBAN FR</h3>
<p>Finom propose un vrai IBAN FR (format FRXX XXXX...), ce qui est important pour les prelevements SEPA, les virements fournisseurs et la credibilite aupres de clients francais. Certaines neobanques proposent des IBAN lituaniens ou irlandais, moins bien acceptes. La carte Mastercard Business existe en version virtuelle (disponible instantanement) et physique, avec limites de paiement et retrait reglables depuis l'app mobile. L'app Finom est notee 4,5/5 sur l'App Store.</p>

<h3>Le cashback : la differentiation cle</h3>
<p>C'est le point fort absolu de Finom, absent chez Shine, Qonto, et la majorite des neobanques pro europeennes. Le cashback est calcule sur les depenses par carte :</p>
<ul>
<li>Plan Solo : 0,5% sur toutes les depenses carte</li>
<li>Plan Team : 1% sur toutes les depenses carte</li>
<li>Plan Premium : jusqu'a 3% sur des categories specifiques (voyages, logiciels, marketing)</li>
</ul>
<p>Exemple concret : avec 5 000 EUR/mois de depenses pro en carte sur le plan Premium, vous recuperez 150 EUR/mois en cashback, soit 1 800 EUR/an. L'abonnement Premium (34 EUR/mois = 408 EUR/an) est largement rentabilise.</p>

<h3>Facturation integree</h3>
<p>Finom integre un module de facturation complet : devis, factures personnalisables, relances automatiques, paiement en ligne par lien de paiement. La facturation est moins avancee que des solutions dediees comme Freebe ou Tiime, mais couvre 90% des besoins d'un freelance ou d'une TPE. Les exports comptables (CSV, PDF) permettent la transmission a votre expert-comptable. Finom travaille sur la conformite facturation electronique 2026, a confirmer.</p>

<h3>Gestion d'equipe et multi-cartes</h3>
<p>Sur Team et Premium, Finom permet de gerer plusieurs collaborateurs avec des droits differencies (lecture, depenses plafonnees, admin), d'emettre des cartes virtuelles illimitees par projet ou prestataire, et de categoriser automatiquement les depenses pour le reporting. C'est ce qui le rend superieur a Shine pour les petites equipes de 2 a 5 personnes.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>Cashback jusqu'a 3%</strong> : unique sur le marche des neobanques pro europeennes</li>
<li><strong>IBAN FR natif</strong> : pas d'IBAN etranger, credibilite aupres des partenaires francais</li>
<li><strong>Multi-cartes et droits utilisateurs</strong> : bien pense pour les equipes de 2-10</li>
<li><strong>App mobile 4,5/5</strong> : interface fluide et bien concue</li>
<li><strong>Premier mois offert</strong> : permet de tester sans risque</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Pas de chequier</strong> : problematique pour artisans et professions liberales</li>
<li><strong>Pas de mise de cote URSSAF/TVA</strong> : fonctionnalite phare de Shine absente</li>
<li><strong>Service client variable</strong> : le support peut etre lent en dehors des heures de pointe</li>
<li><strong>Facturation electronique 2026 incertaine</strong> : confirmation PDP a venir</li>
</ul>

<h2>Pour qui Finom est-il ideal ?</h2>
<ul>
<li><strong>Freelances avec beaucoup de depenses pro</strong> : SaaS, publicite, materiel, deplacements -- le cashback est tres rentable</li>
<li><strong>TPE et petites equipes de 2-5 personnes</strong> : gestion multi-cartes et droits differencies</li>
<li><strong>Commercants et artisans B2B</strong> : IBAN FR + carte physique pour les paiements fournisseurs</li>
</ul>
<p>Si vous avez peu de depenses pro mensuelles (moins de 1 000 EUR/mois), Shine ou Qonto peuvent suffire. Pour la facturation pure sans compte bancaire, preferez <a href="/blog/freebe-avis-test-complet">Freebe</a> ou <a href="/blog/tiime-avis-test-complet">Tiime</a>.</p>

<h2>Comparaison Finom vs concurrents</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#0ea5e9;">Finom</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#f59e0b;">Shine</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Qonto</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Cashback carte</td>
      <td style="padding:8px 12px;text-align:center;color:#0ea5e9;font-weight:600;">Oui (0,5-3%)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Mise de cote auto (TVA/URSSAF)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">IBAN FR</td>
      <td style="padding:8px 12px;text-align:center;color:#0ea5e9;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui (SG)</td>
      <td style="padding:8px 12px;text-align:center;font-weight:600;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Tarif min</td>
      <td style="padding:8px 12px;text-align:center;">14 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">7,90 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">11 EUR/mois</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">Grosses depenses pro</td>
      <td style="padding:8px 12px;text-align:center;">AE tout-en-un</td>
      <td style="padding:8px 12px;text-align:center;">PME multi-users</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Finom 2026</h2>
<p><strong>Finom est-il une vraie banque ?</strong> Finom est un etablissement de monnaie electronique agree par la Banque de Lituanie (passeport europeen valable dans toute l'UE). Les fonds sont separes des actifs de Finom et proteges selon la reglementation europeenne EME. Ce n'est pas une banque au sens strict (pas de depot garanti par le FGDR francais) mais vos fonds sont isoles et proteges en cas de faillite de Finom.</p>
<p><strong>Le cashback Finom est-il impose ?</strong> Le cashback professionnel est en principe un rabais commercial et non un revenu imposable. Cependant, cela peut varier selon votre structure juridique. Consultez votre expert-comptable pour le traitement comptable adapte a votre situation.</p>
<p><strong>Finom est-il compatible avec la facturation electronique 2026 ?</strong> Finom propose de la facturation integree mais la certification PDP (Plateforme de Dematerialisation Partenaire) pour l'obligation 2026 n'est pas encore confirmee. Pour la facturation electronique certifiee, tournez-vous vers <a href="/blog/pennylane-avis-test-complet">Pennylane</a> ou <a href="/blog/sellsy-avis-test-complet">Sellsy</a>, qui sont deja agrees DGFiP.</p>
<p><strong>Finom vs Qonto : lequel choisir ?</strong> Qonto est plus etabli (plus de 500 000 clients), avec un meilleur service client et des intégrations comptables plus larges, mais pas de cashback. Finom est plus recents mais son cashback le rend plus rentable pour les grosses depenses. Pour une equipe de 10+ personnes, Qonto est generalement preferable.</p>

<p>Essayez <a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F" rel="nofollow sponsored noopener noreferrer" target="_blank">Finom gratuitement pendant 30 jours</a>, ou consultez notre <a href="/comparatif">comparatif complet</a>.</p>
<p>Pour situer Finom face aux autres offres, consultez la <a href="/comparatif/finom">fiche comparatif Finom</a> et le <a href="/barometre-prix">baromètre des prix des logiciels de facturation</a>.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-pme-comparatif',
    title: 'Meilleur Logiciel de Facturation pour PME en 2026 : Comparatif Complet',
    excerpt: 'Vous gerez une PME de 5 a 50 personnes ? Comparez les meilleurs logiciels de facturation : Pennylane, Sellsy, Sage, EBP, Cegid. Fonctionnalites, prix et avis.',
    date: '2026-11-08',
    readTime: 11,
    category: 'Guides',
    keywords: ['logiciel facturation pme', 'meilleur logiciel pme', 'facturation entreprise', 'gestion pme logiciel', 'pennylane pme'],
    image: '/blog/logiciel-facturation-pme-comparatif.svg',
    content: `
<h2>Pourquoi les besoins d'une PME different d'un freelance</h2>
<p>Un auto-entrepreneur a besoin d'envoyer des factures simples. Une PME de 10 personnes, c'est autre chose : plusieurs utilisateurs, validation des factures par un manager, suivi des devis par commercial, relances automatiques, rapprochement bancaire, preparation du bilan... Les enjeux ne sont pas les memes.</p>
<p>Ce guide est specifiquement dedie aux <strong>PME de 5 a 50 salaries</strong> qui cherchent une solution professionnelle, capable de croitre avec eux.</p>

<h2>Criteres de selection pour une PME</h2>
<ul>
<li><strong>Multi-utilisateurs</strong> : Gestion des droits (comptable, commercial, direction)</li>
<li><strong>Certification facturation electronique 2026</strong> : Obligation legale pour les entreprises assujetties</li>
<li><strong>Connecteur expert-comptable</strong> : Export FEC, connexion Dext/iBanFirst...</li>
<li><strong>API et integrations</strong> : Connexion CRM, logistique, e-commerce</li>
<li><strong>Support francophone</strong> : Essentiel pour les questions reglementaires francaises</li>
</ul>

<h2>Les 5 meilleures solutions pour PME en 2026</h2>

<h3>1. Pennylane - Le meilleur pour les PME avec expert-comptable</h3>
<p>Pennylane s'est impose comme la reference pour les PME qui travaillent avec un expert-comptable. La collaboration temps reel directement dans le logiciel est unique sur le marche francais.</p>
<ul>
<li>Prix : a partir de 49 EUR/mois (PME), 99 EUR/mois avec comptabilite complete</li>
<li>Points forts : Collaboration expert-comptable native, certification PDP facturation electronique, tresorerie temps reel</li>
<li>Ideal pour : Startups, PME en croissance rapide, entreprises avec expert-comptable</li>
</ul>
<p>Essayez <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane gratuitement pendant 30 jours</a>.</p>

<h3>2. Sellsy - Le meilleur pour les PME avec equipe commerciale</h3>
<p>Si vous avez des commerciaux, Sellsy est la seule solution qui integre vraiment un CRM et la facturation. Plus besoin de synchroniser HubSpot et votre logiciel de facturation.</p>
<ul>
<li>Prix : a partir de 39 EUR/mois (1 utilisateur), 129 EUR/mois (5 utilisateurs)</li>
<li>Points forts : CRM natif, gestion de projets, facturation complete, support francais de qualite</li>
<li>Ideal pour : PME B2B avec commerciaux, agences, ESN</li>
</ul>
<p>Essayez <a href="https://go.sellsy.com/landing/indirect-sellsy-partner-program?kfl_ln=gb-conseil">Sellsy gratuitement pendant 15 jours</a>.</p>

<h3>3. Sage 50cloud - La solution des comptables traditionnels</h3>
<p>Sage est la reference historique de la comptabilite PME en France. Sage 50cloud est la version cloud, compatible avec les cabinets d'expertise comptable et les banques traditionnelles.</p>
<ul>
<li>Prix : a partir de 59 EUR/mois</li>
<li>Points forts : Reference chez les experts-comptables, fiable, tres complet en comptabilite</li>
<li>Ideal pour : Entreprises traditionnelles, secteurs reglementes (BTP, industrie)</li>
</ul>

<h3>4. EBP Facturation PRO - Pour les TPE/PME classiques</h3>
<p>EBP est le logiciel le plus repandu chez les artisans et commercants francais. Sa version PRO est complete pour les PME jusqu'a 20 personnes.</p>
<ul>
<li>Prix : 19 EUR/mois (abonnement annuel)</li>
<li>Points forts : Prix competitif, tres connu des experts-comptables, installation locale possible</li>
<li>Ideal pour : Artisans, commercants, PME traditionnelles peu digitalisees</li>
</ul>

<h3>5. Cegid Loop - Pour les PME qui veulent aller vers l'ERP</h3>
<p>Cegid Loop est la solution de Cegid pour les PME de 10 a 100 salaries qui veulent une solution plus robuste qu'un simple logiciel de facturation.</p>
<ul>
<li>Prix : sur devis (environ 100-300 EUR/mois selon configuration)</li>
<li>Points forts : ERP leger, gestion RH integree, tres certifie pour la facturation electronique</li>
<li>Ideal pour : PME de 20+ personnes, secteur public, grandes structures</li>
</ul>

<h2>La facturation electronique 2026 : obligation critique pour les PME</h2>
<p>A partir du 1er septembre 2026, toutes les entreprises assujetties a la TVA devront emettre leurs factures B2B via une Plateforme de Dematerialisation Partenaire (PDP) agreee. Pour les PME, c'est une decision urgente : assurez-vous que votre logiciel de facturation est certifie ou sera certifie avant cette date.</p>
<p>Solutions certifiees PDP dans notre comparatif : Pennylane, Sellsy, Sage 50cloud, Cegid Loop.</p>
<p>Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide complet sur la facturation electronique 2026</a> pour comprendre vos obligations.</p>

<h2>Notre recommandation selon votre profil</h2>
<ul>
<li><strong>PME avec expert-comptable</strong> : Pennylane (collaboration temps reel, prix competitif)</li>
<li><strong>PME avec equipe commerciale B2B</strong> : Sellsy (CRM + facturation integres)</li>
<li><strong>Artisan ou commercant traditionnel</strong> : EBP ou Sage (familier des experts-comptables)</li>
<li><strong>PME en forte croissance</strong> : Pennylane ou Sellsy, puis Cegid quand vous depassez 50 personnes</li>
</ul>
<p>Pour les freelances et auto-entrepreneurs, consultez notre guide <a href="/blog/meilleur-logiciel-facturation-freelance">meilleur logiciel de facturation pour freelance</a> qui vous correspond mieux.</p>

<h2>FAQ : Logiciel de facturation pour PME</h2>
<p><strong>Quelle est la difference entre un logiciel de facturation et un ERP ?</strong> Un logiciel de facturation gere la creation et l'envoi des factures. Un ERP (comme SAP ou Cegid) integre aussi la gestion des stocks, la production, les RH... Pour une PME de moins de 50 personnes, un bon logiciel de facturation avec API suffit generalement.</p>
<p><strong>Mon logiciel actuel est-il conforme a la facturation electronique 2026 ?</strong> Verifiez si votre logiciel figure sur la liste des PDP agreees par la DGFiP (disponible sur impots.gouv.fr). Si non, migrez avant septembre 2026.</p>
<p><strong>Combien coute un logiciel de facturation pour une PME de 10 personnes ?</strong> Comptez entre 50 et 200 EUR/mois selon les fonctionnalites. Certaines solutions comme Pennylane ont des modeles au nombre d'utilisateurs, d'autres (EBP) ont des tarifs fixes. Le ROI se calcule rapidement sur le temps gagne en gestion comptable.</p>
    `.trim(),
  },
  {
    slug: 'note-de-frais-auto-entrepreneur-guide',
    title: 'Note de Frais Auto-Entrepreneur : Ce que Vous Pouvez Deduire en 2026',
    excerpt: 'Notes de frais et deductions pour auto-entrepreneur : repas professionnels, deplacement, materiel, internet... Tout ce que vous pouvez deduire legalement de vos revenus.',
    content: `
<h2>Notes de frais et auto-entrepreneur : une realite plus complexe qu'il n'y parait</h2>
<p>En tant qu'auto-entrepreneur (micro-entrepreneur), votre regime fiscal est simplifie : vous payez un impot forfaitaire sur votre chiffre d'affaires, sans deduire vos charges reelles. Cela signifie que les "notes de frais" n'existent pas en tant que telles dans le regime micro.</p>
<p>Cependant, vous pouvez tout a fait facturer certains frais a vos clients et gerer des depenses professionnelles qui impactent votre tresorerie. Ce guide vous explique tout.</p>

<h2>La realite du regime micro : pas de deduction de charges</h2>
<p>Dans le regime de la micro-entreprise, l'administration fiscale applique un abattement forfaitaire sur votre chiffre d'affaires pour tenir compte de vos charges :</p>
<ul>
<li><strong>71 % d'abattement</strong> pour les activites de vente de marchandises</li>
<li><strong>50 % d'abattement</strong> pour les prestations de services commerciales et artisanales</li>
<li><strong>34 % d'abattement</strong> pour les professions liberales (consultants, freelances...)</li>
</ul>
<p>Cet abattement est sense couvrir toutes vos charges professionnelles reelles. Vous ne pouvez pas deduire en plus vos depenses reelles, meme si elles depassent l'abattement. C'est le principe du regime micro.</p>

<h2>Ce que vous pouvez facturer en plus de vos honoraires</h2>
<p>Meme si vous ne "deduisez" pas vos charges, vous pouvez <strong>refacturer certains frais a vos clients</strong>. Ces remboursements de frais (appeles debourses) ne font pas partie de votre chiffre d'affaires s'ils sont geres correctement.</p>

<h3>Les debourses : frais refactures au client</h3>
<p>Un debourse est une depense que vous avancez pour le compte de votre client et que vous lui refacturez au reel, avec justificatifs. Pour qu'un debourse ne soit pas integre a votre CA :</p>
<ul>
<li>Il doit etre engage pour le compte et sur ordre expres du client</li>
<li>Vous devez rendre compte au client des depenses exactes</li>
<li>Vous devez etre remboursee a l'euro pres (pas de marge)</li>
</ul>
<p>Exemples typiques de debourses : billet de train pour se rendre chez un client, achat de materiel specifique pour une mission, frais d'hebergement sur un chantier client.</p>

<h3>Comment facturer les debourses ?</h3>
<p>Sur votre facture, mentionnez les debourses sur une ligne separee avec la mention "Debourse" ou "Frais refactures". Gardez precisement toutes les preuves (billets, tickets, factures) pour justifier ces remboursements en cas de controle.</p>
<p>Un logiciel comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a> vous permet de gerer facilement ces debourses et de les integrer a vos factures.</p>

<h2>Depenses professionnelles courantes pour auto-entrepreneurs</h2>
<p>Meme si vous ne les deduisez pas fiscalement, il est important de suivre vos depenses professionnelles pour :</p>
<ul>
<li>Evaluer la rentabilite reelle de votre activite</li>
<li>Decider si le passage en societe (SASU, EURL) serait plus avantageux</li>
<li>Negocier vos tarifs en consequence</li>
</ul>

<h3>Materiels et equipements</h3>
<p>Ordinateur, smartphone, imprimante, peripheriques... Tout le materiel utilise pour votre activite est une charge professionnelle. En regime micro, elle est censee etre couverte par l'abattement forfaitaire.</p>
<p>Si vos charges reelles depassent l'abattement (ce qui arrive souvent pour les consultants avec peu de "materiaux"), cela plaide pour passer en regime reel via une EURL ou SASU.</p>

<h3>Abonnements et logiciels</h3>
<p>Votre logiciel de facturation (<a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a>, <a href="https://www.indy.fr/?ae=2183">Indy</a>...), votre suite bureautique, vos outils de marketing, votre stockage cloud... Tous ces abonnements sont des charges professionnelles a suivre.</p>

<h3>Frais de deplacement</h3>
<p>Les frais de deplacement (transport, carburant, peages) peuvent etre refactures en debourses si vous vous deplacez pour un client specifique. Si vous utilisez votre vehicule personnel pour des deplacements professionnels, vous pouvez appliquer le bareme kilometrique officiel pour calculer le cout reel et le refacturer a votre client.</p>

<h3>Repas professionnels</h3>
<p>Les repas pris en deplacement professionnel peuvent etre refactures en debourses si c'est pour le compte d'un client. Les repas avec des clients (repas d'affaires) ne sont pas refacturables en debourses mais representent une charge que vous devriez integrer dans vos tarifs.</p>

<h3>Frais de bureau et telephone</h3>
<p>Si vous travaillez depuis chez vous, une partie de vos loyers, factures internet et electricite peut etre consideree comme professionnelle. Cette quote-part (calculee au prorata de la surface utilisee) ne peut pas etre deduite en regime micro, mais c'est un element a prendre en compte pour evaluer vos charges reelles.</p>

<h2>Quand passer au regime reel ?</h2>
<p>Si vos charges reelles depassent regulierement l'abattement forfaitaire de votre regime, il est probablement temps de passer en regime reel (IS ou IR avec deduction des charges reelles) via une EURL ou une SASU.</p>
<p>Exemple : un consultant en informatique facturai 60 000 EUR/an avec un abattement de 34% (soit 20 400 EUR de charges forfaitaires). Si ses vraies charges (materiel, logiciels, formation, deplacement, telephonie) depassent 20 400 EUR, il paie trop d'impots en micro.</p>
<p>Notre guide <a href="/blog/sasu-eurl-choisir-statut-freelance">SASU ou EURL : quel statut choisir comme freelance</a> vous aide a prendre cette decision.</p>

<h2>Comment tenir sa comptabilite en auto-entrepreneur ?</h2>
<p>Meme si vous n'avez pas de comptabilite formelle a tenir (pas de bilan, pas de compte de resultat), vous devez :</p>
<ul>
<li>Tenir un livre des recettes (toutes vos encaissements)</li>
<li>Tenir un registre des achats si vous vendez des marchandises</li>
<li>Conserver toutes vos factures d'achat pendant 10 ans</li>
<li>Conserver toutes vos factures de vente emises pendant 10 ans</li>
</ul>
<p>Un logiciel de facturation pour auto-entrepreneur comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a> vous simplifie enormement cette gestion en automatisant la plupart de ces obligations.</p>

<h2>FAQ : Notes de frais et auto-entrepreneur</h2>
<p><strong>Puis-je deduire mon abonnement internet de mes impots en auto-entrepreneur ?</strong> Non, en regime micro, vous ne pouvez pas deduire vos charges reelles. L'abattement forfaitaire est sense couvrir tous vos frais, y compris internet. Si votre activite genere beaucoup de frais, evaluez l'opportunite de passer en regime reel via une societe.</p>
<p><strong>Comment refacturer mes frais de deplacement a un client ?</strong> Facturez-les en "debourses" sur votre facture : ligne separee, montant exact (avec justificatifs), pas de TVA si vous etes en franchise en base. Gardez bien tous vos titres de transport et tickets de carburant.</p>
<p><strong>Un repas avec un client est-il deductible ?</strong> En regime micro, non. Vous pouvez refacturer au client un repas pris en son nom (si c'est un debourse), mais un repas d'affaires "relationnel" n'est pas deductible. En regime reel (EURL, SASU), il serait partiellement deductible.</p>
<p><strong>Quel logiciel pour gerer mes frais en auto-entrepreneur ?</strong> <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> est specialement concu pour les micro-entrepreneurs et integre la gestion des debourses et des notes de frais dans ses factures. <a href="https://www.indy.fr/?ae=2183">Indy</a> offre une vue complete tresorerie + facturation tres pratique au quotidien.</p>
    `.trim(),
    date: '2026-11-10',
    category: 'Guides',
    readTime: 10,
    author: 'L\'equipe FacturationPro',
    image: '/blog/note-de-frais-freelance-logiciel.svg',
    tags: ['note de frais', 'auto-entrepreneur', 'micro-entreprise', 'deduction', 'debourses'],
  },
  {
    slug: 'deductibilite-charges-freelance',
    title: 'Deductibilite des Charges Freelance : Le Guide Complet 2026 (SASU, EURL)',
    excerpt: 'Quelles charges pouvez-vous deduire en tant que freelance en SASU ou EURL ? Materiel, deplacement, repas, formation, logiciels... Guide complet avec exemples chiffres.',
    content: `
<h2>Charges deductibles en freelance : l'avantage du regime reel</h2>
<p>En tant que freelance en SASU ou EURL, vous beneficiez du regime reel d'imposition : vous pouvez deduire vos charges professionnelles reelles de votre chiffre d'affaires pour ne payer l'impot que sur votre benefice net. C'est l'un des grands avantages par rapport au regime micro-entrepreneur.</p>
<p>Ce guide recense toutes les charges deductibles pour un freelance en 2026 et vous explique les conditions et limites a respecter pour optimiser votre fiscalite legalement.</p>

<h2>Le principe de la deductibilite des charges</h2>
<p>Pour qu'une charge soit deductible, elle doit remplir plusieurs conditions cumulatives :</p>
<ul>
<li><strong>Etre engagee dans l'interet de l'entreprise</strong> (pas une depense personnelle)</li>
<li><strong>Etre justifiee par une facture</strong> ou un document comptable</li>
<li><strong>Correspondre a l'exercice en cours</strong> (principe de l'annualite)</li>
<li><strong>Ne pas etre exclue expressement par la loi</strong> (certains frais somptuaires sont exclus)</li>
</ul>
<p>En SASU, les charges sont payees par la societe. En EURL a l'IS, idem. En EURL a l'IR, elles reduisent votre benefice imposable. Dans tous les cas, conservez soigneusement toutes vos factures pendant au moins 10 ans.</p>

<h2>1. Materiel et equipements informatiques</h2>
<p>Tout le materiel informatique utilise dans le cadre de votre activite est deductible. La question est de savoir si vous le deduisez en une fois ou par amortissement :</p>

<h3>Amortissement vs deduction immediate</h3>
<p><strong>Moins de 500 EUR HT</strong> : deductible en totalite l'annee de l'achat (charges de faible valeur).</p>
<p><strong>Plus de 500 EUR HT</strong> : amorti sur la duree d'utilisation prevue :</p>
<ul>
<li>Ordinateur portable ou fixe : amortissement sur 3 ans (33,33%/an)</li>
<li>Smartphone : amortissement sur 2 a 3 ans</li>
<li>Logiciel informatique : amortissement sur 3 ans (ou deduction immediate si < 500 EUR)</li>
<li>Mobilier de bureau : amortissement sur 5 a 10 ans</li>
</ul>

<h3>Exemples de materiel deductible</h3>
<ul>
<li>Ordinateur portable (MacBook, PC...)</li>
<li>Ecran(s) supplementaire(s)</li>
<li>Clavier, souris, peripheriques</li>
<li>Casque audio professionnel</li>
<li>Imprimante, scanner</li>
<li>Disques durs externes et solutions de sauvegarde</li>
<li>Camera ou microphone pour visioconferences</li>
</ul>

<h2>2. Logiciels et abonnements SaaS</h2>
<p>Tous les abonnements a des outils professionnels sont deductibles en totalite l'annee du paiement :</p>
<ul>
<li><strong>Suite bureautique</strong> : Microsoft 365, Google Workspace</li>
<li><strong>Logiciel de facturation</strong> : <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a>, <a href="https://www.indy.fr/?ae=2183">Indy</a>, <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></li>
<li><strong>Outils de gestion de projet</strong> : Notion, Asana, Trello</li>
<li><strong>Outils de communication</strong> : Slack, Zoom</li>
<li><strong>Adobe Creative Cloud</strong> (pour graphistes, motion designers...)</li>
<li><strong>Outils SEO/marketing</strong> : Semrush, Ahrefs, Mailchimp</li>
<li><strong>Stockage cloud</strong> : Dropbox, Google Drive, iCloud</li>
<li><strong>Antivirus et securite</strong></li>
<li><strong>VPN professionnel</strong></li>
</ul>
<p>Astuce : optez pour des abonnements annuels plutot que mensuels, ils sont souvent 20 a 30% moins chers et tout aussi deductibles.</p>

<h2>3. Frais de deplacement</h2>
<p>Les deplacements professionnels sont deductibles selon leur nature :</p>

<h3>Transports en commun</h3>
<p>Trains, avions, bus, metro, taxis, VTC (Uber, Bolt...) pris dans le cadre de missions professionnelles sont deductibles en totalite sur presentation des justificatifs.</p>

<h3>Vehicule personnel : le bareme kilometrique</h3>
<p>Si vous utilisez votre vehicule personnel pour des deplacements professionnels, vous pouvez deduire les frais au bareme kilometrique fixe par l'administration :</p>
<ul>
<li>Pour un vehicule de 3 CV : 0,456 EUR/km (pour 5 000 km parcourus)</li>
<li>Pour un vehicule de 5 CV : 0,601 EUR/km (pour 5 000 km parcourus)</li>
<li>Pour un vehicule de 7 CV et plus : 0,697 EUR/km (pour 5 000 km parcourus)</li>
</ul>
<p>Le bareme prend en compte l'amortissement, le carburant, les assurances, l'entretien. Il est actuellement redetermine chaque annee par arrete ministeriel. Conservez un carnet de route (date, motif, km parcourus, client).</p>

<h3>Vehicule de societe</h3>
<p>Si votre SASU ou EURL possede un vehicule, toutes les charges liees (assurance, carburant, entretien, amortissement) sont deductibles a 100% des lors que le vehicule est classe "vehicule utilitaire". Pour un vehicule de tourisme, une partie de la TVA et de l'amortissement n'est pas recuperable.</p>

<h3>Hebergement en deplacement</h3>
<p>Les frais d'hotel, chambre d'hote ou Airbnb lors de deplacements professionnels sont deductibles en totalite avec justificatifs. Pas de plafond particulier, mais le montant doit rester raisonnable au regard de la localite et de la mission.</p>

<h2>4. Repas et frais de representation</h2>
<p>Les frais de repas et de representation sont deductibles sous conditions :</p>

<h3>Repas pris seul en deplacement</h3>
<p>Deductibles dans la limite de la difference entre le cout du repas et le montant de la deduction forfaitaire pour repas prise en compte pour les salaries (environ 4,90 EUR en 2026). En pratique, un repas de 15 EUR en deplacement est deductible a hauteur de 15 - 4,90 = 10,10 EUR.</p>

<h3>Repas d'affaires avec clients ou partenaires</h3>
<p>Deductibles a 75% sous reserve que :</p>
<ul>
<li>Le repas soit justifie par un interet commercial (reunion client, negociation...)</li>
<li>Vous conserviez la note avec les noms des personnes presentes et l'objet de la reunion</li>
<li>Le montant reste raisonnable (un repas gastronomique a 500 EUR par personne sera difficilement justifiable)</li>
</ul>

<h3>Frais de representation : cadeaux clients</h3>
<p>Les cadeaux offerts a des clients ou partenaires sont deductibles. La TVA n'est recuperable que si la valeur du cadeau est inferieure a 73 EUR TTC par beneficiaire et par an. Au-dela, la TVA n'est pas deductible. Le montant HT reste deductible en IS.</p>

<h2>5. Frais de bureau et teletravail</h2>
<p>Selon votre situation, les frais de bureau peuvent etre deduits de differentes manieres :</p>

<h3>Bureau en coworking ou location de bureau</h3>
<p>Les loyers d'espaces de coworking ou de bureaux loues sont deductibles en totalite. C'est la solution la plus simple et la plus propre comptablement.</p>

<h3>Domiciliation chez soi</h3>
<p>Si votre entreprise est domiciliee chez vous, vous pouvez facturer un loyer a votre societe pour l'utilisation d'une partie de votre logement. Ce loyer est deductible pour la societe dans la limite du loyer de marche, mais imposable pour vous en tant que revenus fonciers (ou dans vos revenus du foyer si proprietaire). La mise en oeuvre necessite un contrat de domiciliation.</p>

<h3>Quote-part de charges si auto-domiciliation</h3>
<p>Alternative : deduire une quote-part de vos charges de logement (loyer ou mensualite, electricite, internet) proportionnelle a la surface utilisee professionnellement. Exemple : 10 m2 sur 50 m2 = 20% deductibles. Documentez soigneusement ce calcul.</p>

<h3>Abonnement internet et telephone</h3>
<p>La quote-part professionnelle de vos abonnements internet et telephone est deductible. Si vous avez un forfait mixte (perso + pro), deduisez la part raisonnablement professionnelle (50% a 80% selon votre activite).</p>

<h2>6. Formation professionnelle</h2>
<p>Toutes les formations liees a votre activite professionnelle sont deductibles :</p>
<ul>
<li>Formations en ligne (Udemy, Coursera, LinkedIn Learning...)</li>
<li>Livres et ouvrages professionnels</li>
<li>Abonnements a des publications professionnelles</li>
<li>Congres, seminaires, colloques</li>
<li>Coaching professionnel</li>
</ul>
<p>Attention : la formation doit etre en lien avec votre activite actuelle ou son developpement previsible. Un cours de cuisine n'est pas deductible pour un developpeur web... sauf si vous avez un projet de food-tech a defendre !</p>

<h2>7. Frais de communication et marketing</h2>
<ul>
<li>Creation et hebergement de votre site web professionnel</li>
<li>Nom de domaine</li>
<li>Publicite en ligne (Google Ads, Facebook Ads, LinkedIn Ads)</li>
<li>Cartes de visite et supports print</li>
<li>Abonnements aux reseaux sociaux professionnels (LinkedIn Premium...)</li>
<li>Logiciels de creation graphique</li>
<li>Photographe pour votre site ou vos contenus</li>
</ul>

<h2>8. Assurances professionnelles</h2>
<p>Les assurances liees a votre activite professionnelle sont integralement deductibles :</p>
<ul>
<li>Responsabilite civile professionnelle (RC Pro)</li>
<li>Protection juridique professionnelle</li>
<li>Assurance prevoyance (dans certaines limites Madelin)</li>
<li>Assurance chefs d'entreprise</li>
</ul>
<p>En SASU, votre protection sociale est couverte par le regime general (assimile salarie). En EURL a l'IS, vous relevez du regime TNS (Travailleur Non Salarie). Les cotisations TNS sont deductibles du benefice de l'entreprise.</p>

<h2>9. Honoraires de prestataires</h2>
<ul>
<li>Expert-comptable : deductible en totalite</li>
<li>Avocat (redaction de contrats, litige...)</li>
<li>Secretariat et assistanat (administratif)</li>
<li>Sous-traitance de missions</li>
<li>Graphiste, developpeur, prestataire externe</li>
</ul>
<p>Pour un freelance qui utilise <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a> et fait appel a un expert-comptable via la plateforme, les honoraires comptables sont souvent reduits et entierement deductibles.</p>

<h2>Micro-entrepreneur vs SASU/EURL : l'impact reel</h2>
<p>Prenons un exemple concret pour illustrer l'interet du regime reel :</p>
<p><strong>Freelance avec 60 000 EUR de CA et 15 000 EUR de charges reelles</strong></p>
<p>En regime micro (profession liberale) : abattement forfaitaire de 34% = 20 400 EUR. Base imposable = 39 600 EUR.</p>
<p>En regime reel (EURL/SASU IS) : deduction de 15 000 EUR de charges reelles. Benefice imposable = 45 000 EUR. Mais vous pouvez en plus vous verser une remuneration de 20 000 EUR deductible, reduisant le benefice a 25 000 EUR a l'IS.</p>
<p>La difference peut representer plusieurs milliers d'euros d'impots en moins selon votre situation. Notre guide <a href="/blog/sasu-eurl-choisir-statut-freelance">SASU ou EURL : quel statut choisir</a> vous aide a simuler votre cas.</p>

<h2>Comment gerer ses charges deductibles au quotidien ?</h2>
<p>La cle d'une bonne gestion des charges deductibles, c'est l'organisation :</p>
<ul>
<li><strong>Toutes les depenses pro sur un compte dedie</strong> : compte bancaire pro ou compte courant de la societe</li>
<li><strong>Conserver toutes les factures</strong> numeriquement (scan ou application mobile)</li>
<li><strong>Saisir au fil de l'eau</strong> plutot qu'en fin d'annee</li>
<li><strong>Categoriser correctement</strong> chaque depense dans votre logiciel comptable</li>
</ul>
<p>Un logiciel comme <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> integre la gestion des notes de frais et la categorisation automatique des depenses par IA, ce qui simplifie enormement le travail comptable. <a href="https://c3po.link/nQR5AyKCjc">Shine</a> offre aussi un excellent compte pro avec gestion des frais integree pour les independants.</p>

<h2>FAQ : Deductibilite des charges freelance</h2>
<p><strong>Puis-je deduire mon abonnement Spotify en tant que freelance ?</strong> Non, Spotify est un abonnement personnel. En revanche, si vous etes musicien ou producteur de podcasts professionnels, un abonnement a une bibliotheque musicale professionnelle est deductible.</p>
<p><strong>Mon macbook est-il deductible a 100% ?</strong> Oui, mais sur 3 ans (amortissement). Si vous l'avez achete 2 000 EUR HT, vous deduisez environ 667 EUR/an pendant 3 ans. Si vous l'utilisez aussi a titre personnel, vous ne deduisez que la quote-part professionnelle (80% si vous l'utilisez principalement pour le travail).</p>
<p><strong>Les frais de coiffure sont-ils deductibles pour un freelance ?</strong> Non, sauf cas tres specifiques (acteurs, presentateurs TV...) ou la tenue est directement liee a l'activite. Pour un consultant ou un developpeur, les frais de presentation personnelle ne sont pas deductibles.</p>
<p><strong>Puis-je deduire les interets d'un emprunt pour financer mon activite ?</strong> Oui. Si vous avez emprunte pour financer du materiel ou le fonds de roulement de votre activite, les interets d'emprunt sont deductibles. L'investissement lui-meme est amorti.</p>
    `.trim(),
    date: '2026-11-11',
    category: 'Guides',
    readTime: 12,
    author: 'L\'equipe FacturationPro',
    image: '/blog/deductibilite-charges-freelance.svg',
    tags: ['charges deductibles', 'freelance', 'SASU', 'EURL', 'fiscalite', 'comptabilite'],
  },
  {
    slug: 'contrat-freelance-modele-gratuit',
    title: 'Contrat Freelance : Modele Gratuit et Guide Complet 2026',
    excerpt: 'Telechargez un modele de contrat freelance gratuit et comprenez les clauses essentielles a inclure : mission, tarifs, propriete intellectuelle, confidentialite et resiliation.',
    content: `
<h2>Pourquoi un contrat freelance est indispensable</h2>
<p>Un contrat freelance n'est pas une formalite bureaucratique : c'est votre meilleure protection en cas de litige avec un client. Il definit clairement les droits et obligations de chaque partie, evite les malentendus sur le perimetre de la mission et vous donne une base juridique solide en cas d'impaye ou de conflit.</p>
<p>Pourtant, de nombreux freelances travaillent encore sur la base d'un simple echange d'emails ou d'une poignee de main. C'est une erreur qui peut couter tres cher. Ce guide vous explique les clauses essentielles d'un contrat freelance et vous fournit un modele complet a adapter.</p>

<h2>Les 10 clauses essentielles d'un contrat freelance</h2>

<h3>1. Identification des parties</h3>
<p>Le contrat doit identifier precisement les deux parties : vous (votre nom, statut juridique, SIRET, adresse) et votre client (raison sociale, SIRET, adresse, nom du representant legal). C'est la base de tout contrat valide.</p>

<h3>2. Description de la mission</h3>
<p>C'est la clause la plus importante. Elle doit decrire avec precision :</p>
<ul>
<li>La nature exacte des prestations (developpement, conseil, redaction, design...)</li>
<li>Les livrables attendus (fichiers, documents, code source...)</li>
<li>Le perimetre inclus ET exclu (evitez le scope creep)</li>
<li>Les criteres de validation ou de reception</li>
</ul>
<p>Plus cette description est precise, moins vous aurez de litiges sur "c'etait compris dans la mission".</p>

<h3>3. Duree et calendrier</h3>
<p>Precisez la date de debut, la date de fin prevue (ou la duree), et si possible les jalons intermediaires. Si la mission est recurrente (temps partiel mensuel), precisez la frequence et les modalites de renouvellement ou de resiliation.</p>

<h3>4. Tarifs et conditions de paiement</h3>
<p>Cette clause doit mentionner :</p>
<ul>
<li>Votre tarification (taux horaire, journalier, forfait, ou abonnement mensuel)</li>
<li>Le montant total ou estimatif HT et TTC (si vous facturez la TVA)</li>
<li>Les modalites de paiement : echeances, acompte (30 a 50% a la commande est courant)</li>
<li>Les delais de paiement : 30 jours max pour les professionnels (loi LME), 45 jours fin de mois</li>
<li>Les penalites de retard : minimum 3 fois le taux d'interet legal + 40 EUR d'indemnite forfaitaire</li>
</ul>

<h3>5. Propriete intellectuelle</h3>
<p>C'est une clause souvent negligee mais cruciale. Par defaut en droit francais, le createur conserve les droits sur son oeuvre. Pour que le client puisse utiliser librement vos livrables, il faut prevoir une cession des droits :</p>
<ul>
<li>Etendue de la cession : utilisation, reproduction, modification, commercialisation</li>
<li>Territoire : France, monde entier</li>
<li>Duree : pendant la duree du contrat, ou pour la duree legale des droits d'auteur</li>
</ul>
<p>Attention : si vous coupez la prestation sans avoir recu le paiement complet, vous pouvez contractuellement prevoir que les droits ne sont transferes qu'a paiement integral.</p>

<h3>6. Confidentialite (NDA)</h3>
<p>Obligatoire si vous avez acces a des informations sensibles du client (strategy, donnees clients, code source proprietaire). Precisez :</p>
<ul>
<li>La nature des informations confidentielles</li>
<li>Les obligations de non-divulgation</li>
<li>La duree : generalement 2 a 5 ans apres la fin de la mission</li>
</ul>

<h3>7. Clause de non-concurrence (optionnelle)</h3>
<p>Certains clients demandent une clause vous interdisant de travailler pour leurs concurrents directs pendant la duree de la mission. Cette clause est valide si elle est limitee dans le temps, le territoire et le secteur. Negociez une contrepartie financiere si elle est tres restrictive.</p>

<h3>8. Responsabilite et garanties</h3>
<p>Limitez votre responsabilite au montant des honoraires percus. Precisez les cas d'exclusion (force majeure, informations inexactes fournies par le client). Si vous avez une RC Pro, mentionnez-la.</p>

<h3>9. Modification du perimetre</h3>
<p>Prevoyez un processus explicite pour les demandes de modification en cours de mission (avenants ecrits, delai de reponse, impact sur le prix). C'est la meilleure protection contre le scope creep.</p>

<h3>10. Resiliation</h3>
<p>Precisez les conditions de rupture du contrat :</p>
<ul>
<li>Delai de preavis (2 a 4 semaines selon la duree)</li>
<li>Facturation des travaux realises en cas de resiliation anticipee</li>
<li>Cas de resiliation immediate (non-paiement, comportement abusif)</li>
</ul>

<h2>Modele de contrat freelance (structure type)</h2>
<p>Voici la structure d'un contrat freelance standard que vous pouvez adapter :</p>

<h3>Preambule</h3>
<p>"Entre [Votre nom/societe], [statut], immatricule(e) sous le numero SIRET [X], dont le siege social est situe [adresse], represente(e) par [nom], ci-apres denomme 'le Prestataire'...</p>
<p>Et [Nom du client], [statut], immatricule sous le numero SIRET [X], dont le siege social est situe [adresse], represente par [nom], ci-apres denomme 'le Client'..."</p>

<h3>Article 1 - Objet du contrat</h3>
<p>"Le Prestataire s'engage a realiser pour le Client la/les prestation(s) suivante(s) : [description detaillee]."</p>

<h3>Article 2 - Duree</h3>
<p>"La mission debutera le [date] et se terminera le [date]. Toute prolongation fera l'objet d'un avenant."</p>

<h3>Articles 3 a 10</h3>
<p>Reprenez les 10 clauses decrites ci-dessus et redigez-les pour votre situation specifique. Chaque article doit etre numerote et clairement intitule.</p>

<h3>Signatures</h3>
<p>"Fait en deux exemplaires originaux, a [ville], le [date]. Signature du Prestataire + signature du Client (avec la mention 'Lu et approuve')."</p>

<h2>Contrat ou CGV : quelle difference ?</h2>
<p>Les Conditions Generales de Vente (CGV) sont un document standardise qui s'applique a l'ensemble de vos clients. Le contrat est un document sur mesure pour une mission specifique. Dans la pratique :</p>
<ul>
<li>Pour des missions recurrentes ou importantes : utilisez un contrat specifique</li>
<li>Pour des missions ponctuelles et simples : vos CGV + un bon de commande accepte par le client peuvent suffire</li>
<li>Les CGV sont opposables si le client en a eu connaissance avant la commande (mentionnez-les sur vos devis)</li>
</ul>

<h2>La signature electronique : valide juridiquement</h2>
<p>La signature electronique qualifiee a la meme valeur juridique qu'une signature manuscrite en droit francais (article L100 du Code de commerce, reglement eIDAS europeen). Des outils comme DocuSign, SignRequest ou <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> permettent de signer des contrats electroniquement de facon securisee.</p>
<p>Pour vos contrats simples, un email d'acceptation explicite ("Je valide le devis et les conditions") peut aussi constituer une preuve suffisante, meme sans signature formelle.</p>

<h2>Et si le client refuse de signer un contrat ?</h2>
<p>Un client qui refuse systematiquement tout formalisme contractuel est un signal d'alerte. Dans ce cas :</p>
<ul>
<li>Demandez a minima la validation ecrite du devis, avec reference explicite a vos CGV</li>
<li>Exigez un acompte plus important avant de demarrer (50% minimum)</li>
<li>Documentez tout par ecrit (emails, messages...)</li>
<li>Evaluez si la relation est vraiment saine avant de vous engager</li>
</ul>

<h2>Gerer ses contrats et sa facturation avec un logiciel</h2>
<p>Un bon logiciel de gestion freelance vous permet de creer, envoyer et suivre vos devis et contrats directement. <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> integre la gestion des devis, factures et suivi des missions dans une interface simple pensee pour les freelances. <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> propose une gestion complete incluant la signature electronique et le suivi comptable.</p>
<p>Ces outils conservent un historique complet de vos documents et vous alertent sur les devis en attente de validation ou les factures impayees.</p>

<h2>FAQ : Contrat freelance</h2>
<p><strong>Un contrat oral est-il valide ?</strong> Oui, mais quasiment impossible a prouver en cas de litige. Privilegiez toujours l'ecrit, meme un simple echange d'emails confirmant les termes.</p>
<p><strong>Dois-je faire relire mon contrat par un avocat ?</strong> Pour les missions importantes (> 10 000 EUR), un conseil juridique peut etre judicieux. Pour les missions courantes, un modele de contrat standard bien redige suffit generalement.</p>
<p><strong>Que faire en cas d'impaye ?</strong> D'abord une relance amiable, puis une mise en demeure par LRAR, puis une procedure d'injonction de payer (gratuite, sans avocat jusqu'a 10 000 EUR). Notre guide <a href="/blog/relance-facture-impayee-modele">relance facture impayee</a> detaille toutes les etapes.</p>
<p><strong>Mon contrat doit-il etre en francais ?</strong> Pour un client francais, un contrat en anglais est valide juridiquement mais peut compliques les litiges. Privilegiez le francais ou prevoyez une version bilingue avec la version francaise faisant foi.</p>
    `.trim(),
    date: '2026-11-12',
    category: 'Guides',
    readTime: 12,
    author: 'L\'equipe FacturationPro',
    image: '/blog/contrat-freelance-modele-gratuit.svg',
    tags: ['contrat freelance', 'modele contrat', 'propriete intellectuelle', 'NDA', 'CGV'],
  },
  {
    slug: 'taux-journalier-moyen-freelance',
    title: 'Taux Journalier Moyen (TJM) Freelance 2026 : Comment le Calculer et le Negocier',
    excerpt: 'Comment calculer votre TJM freelance ? Simulateur, grille par metier et conseils pour negocier votre tarif sans sous-evaluer votre travail. Guide complet 2026.',
    content: `
<h2>Qu'est-ce que le TJM (Taux Journalier Moyen) ?</h2>
<p>Le TJM, ou Taux Journalier Moyen, est le tarif que vous facturez par jour de travail a vos clients. C'est la reference principale pour tarifer votre activite de freelance, notamment dans le conseil, l'IT, la communication et les metiers intellectuels en general.</p>
<p>En 2026, les TJM varient enormement selon le metier, l'experience, la specialisation et la region : de 200 EUR/jour pour un junior en province a 1 500 EUR/jour ou plus pour un expert senior tres specialise en Ile-de-France.</p>

<h2>La formule de calcul du TJM</h2>
<p>Voici la formule de base pour calculer votre TJM :</p>
<p><strong>TJM = (Salaire cible + Charges + Frais) / Nombre de jours facturables</strong></p>

<h3>Etape 1 : Determiner votre revenu cible net</h3>
<p>Commencez par le salaire net mensuel que vous souhaitez obtenir. Exemples :</p>
<ul>
<li>Revenu cible : 4 000 EUR net/mois</li>
<li>Annuel : 4 000 x 12 = 48 000 EUR net/an</li>
</ul>

<h3>Etape 2 : Calculer le chiffre d'affaires necessaire</h3>
<p>En SASU ou EURL (IS), la relation entre votre remuneration et le CA est complexe (charges sociales, IS, dividendes...). Une approximation courante : CA = Revenu net x 2,5 a 3. Pour 48 000 EUR nets : CA cible = 120 000 a 144 000 EUR HT.</p>
<p>Ce ratio depend de votre statut, de votre niveau de charges et de votre optimisation fiscale. Un expert-comptable peut vous aider a affiner ce calcul.</p>

<h3>Etape 3 : Estimer les jours facturables</h3>
<p>Une annee compte 365 jours, mais combien sont vraiment facturables ?</p>
<ul>
<li>365 jours totaux</li>
<li>- 104 jours de week-end = 261 jours ouvrables</li>
<li>- 25 jours de conges = 236 jours</li>
<li>- 11 jours feries = 225 jours</li>
<li>- 20 jours de maladie, formation, prospection, admin = 205 jours</li>
<li>- 15% de non-facturation (recherche de missions, periods creuses) = 175 jours facturables</li>
</ul>
<p>En pratique, 150 a 200 jours facturables par an est une fourchette realiste pour la plupart des freelances.</p>

<h3>Etape 4 : Calculer le TJM</h3>
<p>TJM = CA annuel / Jours facturables = 130 000 / 175 = <strong>743 EUR/jour</strong></p>
<p>Arrondissez a un chiffre "propre" (750, 800...) et ajustez selon le marche.</p>

<h2>TJM moyen par metier en 2026</h2>
<p>Voici des fourchettes de TJM par metier en France, basees sur les donnees du marche 2026 :</p>

<h3>Developpement et IT</h3>
<ul>
<li>Developpeur junior (0-3 ans) : 350 - 500 EUR/jour</li>
<li>Developpeur confirmé (3-7 ans) : 500 - 750 EUR/jour</li>
<li>Developpeur senior (7 ans+) : 700 - 1 000 EUR/jour</li>
<li>Architecte / CTO part-time : 900 - 1 500 EUR/jour</li>
<li>Data Scientist : 600 - 900 EUR/jour</li>
<li>DevOps / SRE : 600 - 900 EUR/jour</li>
<li>Product Manager : 500 - 800 EUR/jour</li>
</ul>

<h3>Design et UX</h3>
<ul>
<li>Graphiste junior : 250 - 400 EUR/jour</li>
<li>UX/UI Designer confirme : 400 - 650 EUR/jour</li>
<li>Directeur artistique senior : 600 - 900 EUR/jour</li>
</ul>

<h3>Marketing et communication</h3>
<ul>
<li>Community Manager : 200 - 400 EUR/jour</li>
<li>Consultant SEO : 400 - 700 EUR/jour</li>
<li>Consultant marketing digital senior : 600 - 1 000 EUR/jour</li>
<li>Directeur marketing part-time : 800 - 1 200 EUR/jour</li>
</ul>

<h3>Conseil et management</h3>
<ul>
<li>Consultant junior : 450 - 650 EUR/jour</li>
<li>Consultant confirme : 650 - 900 EUR/jour</li>
<li>Manager de transition : 900 - 1 500 EUR/jour</li>
<li>DG / DAF part-time (C-Level) : 1 000 - 2 000 EUR/jour</li>
</ul>

<h3>Metiers juridiques et finance</h3>
<ul>
<li>Comptable / DAF junior : 400 - 600 EUR/jour</li>
<li>Avocat consultant : 800 - 1 500 EUR/jour</li>
<li>Expert-comptable independant : 600 - 1 000 EUR/jour</li>
</ul>

<h2>6 facteurs qui influencent votre TJM</h2>

<h3>1. L'experience et la specialisation</h3>
<p>Un expert en cybersecurité, en IA ou en finance de marche peut facturer 2 a 3 fois plus qu'un generaliste, car sa competence est rare et a forte valeur ajoutee.</p>

<h3>2. La localisation</h3>
<p>Les TJM en Ile-de-France sont 20 a 40% plus eleves qu'en province pour les memes competences. Le remote generalise a partiellement reduit cet ecart, mais il subsiste.</p>

<h3>3. Le type de client</h3>
<p>Les grands comptes (CAC 40, ministeres) payent generalement mieux que les PME, mais leurs processus sont plus lourds. Les startups paient souvent moins mais offrent plus de flexibilite et d'agilite.</p>

<h3>4. La duree et la recurrence</h3>
<p>Une mission longue et recurrente (3 jours/semaine pendant 6 mois) justifie un TJM legerement inferieur a celui d'une mission ponctuelle, car vous avez moins de "temps mort" de prospection.</p>

<h3>5. La tension du marche</h3>
<p>Certains profils sont en tension (architectes cloud, experts SAP, specialistes de certaines technologies...) et peuvent negocier des TJM bien au-dessus du marche moyen.</p>

<h3>6. Le canal d'acquisition</h3>
<p>Un client trouve via votre reseau (LinkedIn, bouche-a-oreille) accepte generalement un TJM plus eleve qu'un client trouve via une plateforme de freelancing (Malt, Upwork...) qui met en competition les prestataires.</p>

<h2>Comment negocier votre TJM ?</h2>
<p>La negociation tarifaire est un exercice ou beaucoup de freelances peinent. Quelques principes :</p>
<ul>
<li><strong>Ancrez haut</strong> : donnez toujours votre tarif superieur en premier, le client negociera vers le bas</li>
<li><strong>Ne justifiez pas</strong> : "mon TJM est de 800 EUR" est plus fort que "j'aurais besoin de 800 EUR parce que..."</li>
<li><strong>Negociez le perimetre, pas le tarif</strong> : si le budget est inferieur, reduisez la mission plutot que votre jour</li>
<li><strong>Valorisez votre ROI</strong> : si votre intervention peut generer 100 000 EUR de CA en plus, 50 000 EUR d'economies ou eviter un litige de 200 000 EUR, votre TJM de 800 EUR est evident</li>
<li><strong>Augmentez regulierement</strong> : prevoyez une revalorisation annuelle de 5 a 10% pour vos clients recurrents</li>
</ul>

<h2>TJM et logiciel de facturation</h2>
<p>Suivi des jours travailles, facturation a la journee, calcul automatique des depassements... Tout cela se gere simplement dans un logiciel de facturation adapte aux freelances. <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> est concu specifiquement pour les freelances et propose un suivi du temps et des missions integre. <a href="https://www.indy.fr/?ae=2183">Indy</a> combine gestion des factures et comptabilite avec une interface simple pour suivre votre activite au jour le jour.</p>

<h2>FAQ : TJM freelance</h2>
<p><strong>TJM ou forfait : que choisir ?</strong> Le TJM est plus simple quand le perimetre est flou. Le forfait est plus avantageux quand vous etes tres efficace et pouvez livrer en moins de temps que prevu. Hybride possible : forfait avec TJM pour les depassements.</p>
<p><strong>Dois-je facturer la TVA sur mon TJM ?</strong> Si vous etes en regime reel (SASU, EURL ou AE au-dela des seuils), oui. Votre TJM s'entend HT, et vous ajoutez 20% de TVA. Un TJM de 800 EUR HT = 960 EUR TTC. Voir notre guide <a href="/blog/tva-auto-entrepreneur-guide">TVA auto-entrepreneur</a>.</p>
<p><strong>Mon TJM peut-il evoluer a la hausse en cours de mission ?</strong> Oui, a condition que cela soit prevu au contrat (clause de revalorisation annuelle) ou que vous negociiez un avenant. Ne renoncez pas a augmenter par peur de perdre le client : un bon client respecte la valeur de votre travail.</p>
<p>Pour calculer ton propre minimum de rentabilité, utilise le <a href="/outils/calculateur-tjm">calculateur de TJM</a> : il part du revenu net voulu, des cotisations, des charges et des jours réellement facturables.</p>
    `.trim(),
    date: '2026-11-13',
    category: 'Guides',
    readTime: 14,
    author: 'L\'equipe FacturationPro',
    image: '/blog/taux-journalier-moyen-freelance.svg',
    tags: ['TJM', 'taux journalier', 'tarif freelance', 'negociation', 'salaire freelance'],
  },
  {
    slug: 'facturer-client-etranger-auto-entrepreneur',
    title: 'Facturer un Client Etranger en Auto-Entrepreneur : Guide Complet 2026',
    excerpt: 'Comment facturer un client etranger (UE ou hors UE) en auto-entrepreneur ? TVA, mention legale, paiement international, reglementation... Tout ce qu\'il faut savoir.',
    content: `
<h2>Peut-on facturer des clients etrangers en auto-entrepreneur ?</h2>
<p>Oui, tout a fait. Il n'y a aucune restriction a facturer des clients hors de France, qu'ils soient dans l'Union Europeenne ou a l'autre bout du monde. C'est meme une opportunite : les tarifs pratiques dans certains pays (UK, USA, Suisse, Pays nordiques) sont souvent nettement plus eleves qu'en France.</p>
<p>En revanche, les regles de TVA, les mentions obligatoires sur la facture et les modalites de paiement sont differentes selon la localisation du client. Ce guide vous explique tout.</p>

<h2>Les regles de TVA avec les clients etrangers</h2>
<p>La TVA est au coeur de la facturation internationale. Les regles dependent de la nature du client (particulier ou professionnel) et de sa localisation.</p>

<h3>Client professionnel dans l'UE (B2B)</h3>
<p>Pour une prestation de services a un professionnel (assujetti a la TVA) dans un autre pays de l'UE : vous ne facturez PAS la TVA francaise. La facture est HT (exoneree de TVA) et c'est le client qui autoliquide la TVA dans son pays. C'est le regime de l'autoliquidation.</p>
<p>Mentions obligatoires sur la facture : "Autoliquidation - Article 283-2 du CGI" ou "VAT Reverse Charge - Article 44 of Directive 2006/112/EC". Vous devez aussi demander le numero de TVA intracommunautaire du client et le faire figurer sur la facture, puis le declarer dans votre Declaation d'Echanges de Services (DES) mensuelle ou trimestrielle.</p>

<h3>Client particulier dans l'UE (B2C)</h3>
<p>Pour un particulier (non assujetti), vous appliquez la TVA du pays du client si votre CA de services numeriques depasse 10 000 EUR dans l'UE (seuil OSS). En dessous, vous pouvez choisir d'appliquer la TVA francaise ou d'utiliser le guichet OSS (One Stop Shop). Pour les services "physiques" (conseil en presentiel, formation...), les regles sont differentes.</p>
<p>Si vous etes en franchise de TVA (auto-entrepreneur sous les seuils), vous ne collectez pas de TVA dans tous les cas.</p>

<h3>Client hors UE (Suisse, UK post-Brexit, USA...)</h3>
<p>Pour un client hors UE, qu'il soit particulier ou professionnel : <strong>pas de TVA francaise</strong>. La facture est HT avec la mention "Exoneration de TVA - article 259-1 du CGI" ou "VAT exempt - export of services".</p>
<p>Exception : pour les services "physiquement localises" en France (location, evenementiel...), la TVA francaise s'applique.</p>

<h2>Mentions obligatoires sur une facture internationale</h2>
<p>En plus des mentions habituelles d'une facture francaise, ajoutez :</p>
<ul>
<li>Numero de TVA intracommunautaire du client (UE uniquement)</li>
<li>Mention d'autoliquidation ou d'exoneration selon le cas</li>
<li>La devise (EUR, USD, GBP...) et le taux de change si applicable</li>
<li>Si la facture est en anglais : les elements obligatoires restent les memes mais traduits</li>
</ul>

<h2>Dans quelle devise facturer ?</h2>
<p>Vous pouvez facturer en n'importe quelle devise, mais vos obligations comptables restent en euros. Si vous facturez en dollars :</p>
<ul>
<li>Indiquez le montant en USD et le taux de change EUR/USD a la date de la facture</li>
<li>La comptabilisation se fait en euros (montant converti)</li>
<li>Le risque de change est pour vous : si le dollar baisse entre la facture et le paiement, vous perdez</li>
</ul>
<p>Conseil : si vous facturez regulierement en devises, ouvrez un compte en devises (Wise Business, Revolut Business) pour limiter les frais de conversion et le risque de change.</p>

<h2>Comment recevoir les paiements internationaux ?</h2>
<p>C'est souvent le principal obstacle : les virements SWIFT ont des frais elevés et des delais longs. Les solutions modernes :</p>
<ul>
<li><strong>Wise Business</strong> : IBAN local dans plusieurs devises, frais tres bas, transfert rapide. Reference pour les freelances qui travaillent avec l'etranger</li>
<li><strong>Revolut Business</strong> : similaire a Wise, avec carte physique incluse</li>
<li><strong>PayPal Business</strong> : tres accepte mais frais eleves (3 a 5%)</li>
<li><strong>Virement SEPA</strong> : gratuit et instantane pour les clients dans la zone euro</li>
<li><strong>Stripe</strong> : si votre client paie par carte bancaire, Stripe permet de recevoir des paiements en ligne dans toutes les devises</li>
</ul>

<h2>Le chiffre d'affaires en devises et les plafonds auto-entrepreneur</h2>
<p>En auto-entrepreneur, vos plafonds de CA (77 700 EUR pour les services) s'appliquent en euros. Si vous encaissez en dollars, convertissez au taux du jour de l'encaissement. Attention : le CA pris en compte est celui encaisse, pas celui facture.</p>
<p>Important : si votre activite internationale se developpe significativement et que vous approchez des plafonds auto-entrepreneur, il peut etre judicieux de passer en SASU ou EURL pour profiter du regime reel et optimiser votre fiscalite. Notre guide <a href="/blog/sasu-eurl-choisir-statut-freelance">SASU ou EURL</a> vous aide a trancher.</p>

<h2>Declarer ses revenus etrangers</h2>
<p>En auto-entrepreneur, vous declaraez votre CA total (France + etranger) a l'URSSAF sur votre declaration mensuelle ou trimestrielle. Les revenus etrangers ne beneficient d'aucun traitement special : ils sont soumis aux memes cotisations et au meme impot que vos revenus francais.</p>
<p>Exception : si vous etes resident fiscal dans un pays etranger, les conventions fiscales bilaterales s'appliquent. Consultez un expert-comptable si vous etes en situation de double residence.</p>

<h2>Logiciel de facturation et clients etrangers</h2>
<p>Un bon logiciel de facturation comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> ou <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> gere les factures en devises etrangeres, les mentions d'autoliquidation et les clients internationaux. <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> propose en outre une integration avec les comptes en devises et un suivi multi-devises particulierement utile si vous avez plusieurs clients etrangers.</p>

<h2>FAQ : Facturer un client etranger</h2>
<p><strong>Dois-je traduire ma facture en anglais ?</strong> Non, une facture en francais est valide pour un client etranger. En pratique, si votre client ne parle pas francais, il sera plus a l'aise avec une facture bilingue FR/EN. C'est une question de relation commerciale, pas d'obligation legale.</p>
<p><strong>Mon client americain me demande un W-8BEN. Qu'est-ce que c'est ?</strong> C'est un formulaire fiscal americain que les non-residents doivent remplir pour certifier qu'ils ne sont pas soumis a l'imposition americaine. Si votre client vous le demande, remplissez-le : il est necessaire pour qu'il puisse vous payer sans retenue a la source aux USA.</p>
<p><strong>Quelle est la difference entre B2B et B2C pour la TVA ?</strong> B2B (Business to Business) = votre client est une entreprise ou un professionnel. B2C (Business to Consumer) = votre client est un particulier. La distinction est fondamentale pour les regles de TVA en Europe.</p>
<p><strong>Mon client suisse me demande de facturer en CHF. Est-ce possible ?</strong> Oui, vous pouvez facturer en francs suisses. Indiquez le montant en CHF et la conversion EUR au taux du jour sur la facture. La Suisse n'est pas dans l'UE donc pas d'autoliquidation : la facture est simplement HT (exoneree de TVA francaise).</p>
    `.trim(),
    date: '2026-11-11',
    category: 'Guides',
    readTime: 11,
    author: 'L\'equipe FacturationPro',
    image: '/blog/facturer-client-etranger-auto-entrepreneur.svg',
    tags: ['client etranger', 'TVA intracommunautaire', 'auto-entrepreneur', 'facturation internationale', 'autoliquidation'],
  },
  {
    slug: 'portage-salarial-vs-freelance',
    title: 'Portage Salarial vs Freelance : Lequel Choisir en 2026 ?',
    excerpt: 'Portage salarial ou freelance independant ? Comparatif complet des avantages, inconvenients, revenus nets et situations ideales pour faire le bon choix en 2026.',
    content: `
<h2>Portage salarial ou freelance : le grand debat</h2>
<p>Vous souhaitez travailler en independant mais vous hesitez entre le portage salarial et le statut de freelance classique (auto-entrepreneur, SASU, EURL) ? Ces deux modes d'exercice vous permettent de travailler pour des clients en toute independance, mais leur fonctionnement, leurs avantages fiscaux et leur niveau de protection sociale sont tres differents.</p>
<p>Ce guide comparatif vous aide a choisir en fonction de votre situation, de vos revenus et de vos priorites.</p>

<h2>Qu'est-ce que le portage salarial ?</h2>
<p>Le portage salarial est un dispositif triangulaire : vous travaillez pour des clients, mais vous etes salarie d'une societe de portage qui gere toute votre administratif. La societe de portage facture vos clients, vous verse un salaire (apres deduction de ses frais et des cotisations sociales) et vous couvre avec le statut de salarie.</p>
<p><strong>Les acteurs du portage salarial :</strong></p>
<ul>
<li>Le consultant porte : vous, le professionnel independant</li>
<li>La societe de portage : l'intermediaire qui vous emploie (ex. ITG, RHsens, Independance et Expansion)</li>
<li>L'entreprise cliente : la societe qui beneficie de vos prestations</li>
</ul>
<p><strong>Comment ca fonctionne ?</strong> Vous signez un contrat de travail (CDI ou CDD) avec la societe de portage. Vous trouvez vos missions vous-meme (le portage ne vous apporte pas de clients). La societe de portage facture votre client le montant convenu, preleve sa commission (generalement 5 a 10%), et vous verse un salaire calcule sur le solde.</p>

<h2>Portage salarial vs freelance : le comparatif</h2>

<h3>Revenus nets</h3>
<p>C'est le nerf de la guerre. Pour un meme chiffre d'affaires, le revenu net est tres different selon le statut :</p>
<p><strong>Exemple pour un CA de 80 000 EUR/an :</strong></p>
<ul>
<li><strong>Auto-entrepreneur (profession liberale)</strong> : cotisations ~22% + abattement 34% = environ 47 000 EUR de revenu imposable. Revenu net apres IR (hypothese 30% de TMI) : ~42 000 EUR</li>
<li><strong>SASU (president assimile salarie)</strong> : remuneration 40k + dividendes optimises = environ 52 000 EUR nets</li>
<li><strong>Portage salarial</strong> : frais de gestion 8% + cotisations sociales ~50% sur le salaire brut = environ 33 000 a 36 000 EUR nets</li>
</ul>
<p>Conclusion : le portage salarial coute cher en cotisations. Vous payez la protection sociale au prix fort.</p>

<h3>Protection sociale</h3>
<p>C'est l'avantage majeur du portage salarial :</p>
<ul>
<li><strong>Portage salarial</strong> : chomage (ARE), retraite du regime general, prevoyance, mutuelle d'entreprise, conges payes, arret maladie... vous beneficiez de la protection complete du salarie</li>
<li><strong>Auto-entrepreneur</strong> : pas de chomage, retraite au RSI (plus faible), maladie limitee</li>
<li><strong>SASU</strong> : proche du salarie si vous vous versez une remuneration, mais pas de chomage pole emploi</li>
</ul>

<h3>Administratif et complexite</h3>
<ul>
<li><strong>Portage salarial</strong> : zero gestion administrative. La societe de portage gere la facturation, les relances, les declarations sociales et fiscales</li>
<li><strong>Auto-entrepreneur</strong> : declarations URSSAF trimestrielles ou mensuelles, simple mais vous devez le faire vous-meme</li>
<li><strong>SASU/EURL</strong> : comptabilite obligatoire, liasse fiscale, AG annuelle... complexite significative sauf si vous utilisez un logiciel comme <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a></li>
</ul>

<h3>Flexibilite et creation d'entreprise</h3>
<ul>
<li><strong>Portage salarial</strong> : pas de structure juridique a creer, ideal pour tester l'independance ou pour une mission ponctuelle</li>
<li><strong>Freelance independant</strong> : vous etes entrepreneur, vous construisez votre marque, votre reputation, votre base clients</li>
</ul>

<h2>Avantages et inconvenients du portage salarial</h2>

<h3>Avantages</h3>
<ul>
<li>Protection sociale complete (chomage, retraite, prevoyance)</li>
<li>Zero gestion administrative</li>
<li>Pas besoin de creer une societe</li>
<li>Ideal pour tester l'independance sans risque</li>
<li>Acces aux droits au chomage entre deux missions</li>
<li>Reconnaissance par certains clients grands comptes (ils preferent un salarie)</li>
</ul>

<h3>Inconvenients</h3>
<ul>
<li>Revenu net significativement inferieur (20 a 30% de moins qu'en SASU optimisee)</li>
<li>Frais de gestion de la societe de portage (5 a 12%)</li>
<li>Moins de marge de manoeuvre pour optimiser fiscalement</li>
<li>Dependance a la societe de portage</li>
<li>Pas adapte aux activites commerciales (vente de produits)</li>
</ul>

<h2>Avantages et inconvenients du freelance independant</h2>

<h3>Avantages</h3>
<ul>
<li>Revenu net superieur, surtout en SASU optimisee</li>
<li>Liberte totale dans la gestion de votre activite</li>
<li>Construction d'une marque personnelle et d'un patrimoine professionnel</li>
<li>Deduction des charges reelles (vs cotisations sur CA brut en portage)</li>
<li>Possibilite de croissance (embauche, partenariats...)</li>
</ul>

<h3>Inconvenients</h3>
<ul>
<li>Pas d'acces au chomage (sauf Ateliers de Reflexion Commerciale pour les dirigeants)</li>
<li>Gestion administrative (meme simplifiee avec les bons outils)</li>
<li>Retraite moins favorable qu'un salarie (surtout en micro)</li>
<li>Vous etes seul responsable en cas de litige client</li>
</ul>

<h2>Qui devrait choisir le portage salarial ?</h2>
<p>Le portage salarial est particulierement adapte si vous :</p>
<ul>
<li>Demarrez en independance et voulez tester sans vous lancer dans la creation d'une societe</li>
<li>Travaillez pour de grands comptes qui exigent un interlocuteur salarie</li>
<li>Etes dans une periode de transition et voulez conserver vos droits au chomage</li>
<li>Avez une mission unique ou occasionnelle (pas une activite reguliere)</li>
<li>N'aimez pas la gestion administrative et preferez vous concentrer sur votre coeur de metier</li>
<li>Votre TJM est eleve (700 EUR+) et vous pouvez absorber les couts en restant profitable</li>
</ul>

<h2>Qui devrait choisir le freelance independant ?</h2>
<p>Le statut de freelance independant (SASU, EURL, ou auto-entrepreneur pour demarrer) est plus adapte si vous :</p>
<ul>
<li>Avez une activite reguliere avec plusieurs clients</li>
<li>Voulez maximiser vos revenus nets</li>
<li>Etes a l'aise avec la gestion administrative (ou vous utilisez des outils adaptes)</li>
<li>Souhaitez construire une marque et une reputation a long terme</li>
<li>Avez des charges deductibles significatives (materiel, sous-traitance...)</li>
<li>Envisagez de developper votre activite (salaries, associes...)</li>
</ul>
<p>Pour la gestion quotidienne de votre facturation et comptabilite en freelance independant, des solutions comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> (specialiste des freelances) ou <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> (comptabilite et fiscalite integrees) simplifient enormement le travail.</p>

<h2>Peut-on cumuler portage salarial et statut independant ?</h2>
<p>Oui, c'est possible ! De nombreux professionnels utilisent le portage salarial pour certains grands comptes (qui le requis) et facturent leurs autres clients en direct via leur SASU ou auto-entreprise. C'est une strategie hybride interessante qui combine la protection sociale du portage avec la flexibilite et les revenus superieurs du statut independant.</p>
<p>Attention cependant : certaines societes de portage interdisent contractuellement l'exercice concurrent d'une activite independante dans le meme secteur.</p>

<h2>FAQ : Portage salarial vs freelance</h2>
<p><strong>Peut-on passer du portage au statut independant facilement ?</strong> Oui. Si vous etes en CDI de portage, vous pouvez demissionner (mais vous perdez vos droits au chomage) ou negocier une rupture conventionnelle. En CDD de portage, attendez la fin du contrat. Rien ne vous empeche ensuite de creer votre SASU ou votre auto-entreprise.</p>
<p><strong>Le portage salarial est-il possible pour toutes les activites ?</strong> Non. Le portage est reserve aux activites de prestation de services intellectuels (conseil, informatique, formation, communication...). Le commerce de marchandises, l'artisanat et les professions reglementees (medecin, avocat...) en sont exclus.</p>
<p><strong>Quelle est la remuneration minimum en portage salarial ?</strong> Depuis 2017, la remuneration minimale en portage salarial est de 2 517 EUR bruts/mois (soit environ 1 900 EUR nets). Si votre CA est trop faible pour atteindre ce minimum, la societe de portage ne peut pas vous salarier.</p>
<p><strong>L'ARE (allocation chomage) est-elle vraiment accessible en portage salarial ?</strong> Oui, si vous avez cotise suffisamment (4 mois sur les 24 derniers mois). C'est l'un des vrais avantages du portage. En revanche, les dirigeants de SASU ou EURL ne sont en general pas eligibles a l'ARE (sauf si un licenciement d'un precedent emploi salarie est recent).</p>
    `.trim(),
    date: '2026-11-12',
    category: 'Guides',
    readTime: 13,
    author: 'L\'equipe FacturationPro',
    image: '/blog/portage-salarial-vs-freelance.svg',
    tags: ['portage salarial', 'freelance', 'statut', 'independant', 'protection sociale'],
  },
  {
    slug: 'comment-trouver-clients-freelance',
    title: 'Comment Trouver des Clients en Freelance : 12 Strategies qui Marchent en 2026',
    excerpt: 'Plateformes, LinkedIn, cold emailing, reseau... Decouvrez les 12 meilleures strategies pour trouver des clients freelance rapidement et construire un portefeuille solide en 2026.',
    content: `
<h2>Trouver des clients freelance : le defi numero un</h2>
<p>Que vous soyez developpeur, designer, consultant ou redacteur, la question "comment trouver des clients ?" est la principale preoccupation des freelances, surtout en debut d'activite. Ce guide vous presente 12 strategies concretes, testees et efficaces, pour developper votre portefeuille clients en 2026.</p>

<h2>1. Les plateformes de freelances</h2>
<p>C'est souvent le premier reflexe, et a juste titre pour demarrer :</p>
<ul>
<li><strong>Malt</strong> : la reference en France pour les freelances tech, conseil et marketing. Tres utilisee par les grandes entreprises. Commission de 10% sur les missions.</li>
<li><strong>Comet</strong> : specialise dans les profils tech et data, missions longues, clients grands comptes.</li>
<li><strong>Creatix</strong> : pour les profils creatifs (design, communication, photo, video).</li>
<li><strong>Upwork / Fiverr</strong> : marchés internationaux, competition plus forte mais volume immense.</li>
<li><strong>Toptal</strong> : selection rigoureuse (top 3% des candidats), mais missions haut de gamme a fort TJM.</li>
</ul>
<p>Avantage : clients deja la. Inconvenient : competition forte, commissions, et dependance a la plateforme.</p>

<h2>2. LinkedIn : votre vitrine professionnelle</h2>
<p>LinkedIn est devenu incontournable pour les freelances B2B. Voici comment l'optimiser :</p>
<ul>
<li><strong>Profil 100% complet</strong> : titre percutant, photo professionnelle, resume qui decrit votre proposition de valeur</li>
<li><strong>Activez "Open to Work"</strong> en mode recruter (visible uniquement par les recruteurs et potentiels clients)</li>
<li><strong>Publiez regulierement</strong> : partagez vos expertises, cas clients (anonymises), conseils pratiques. La visibilite organique est encore bonne sur LinkedIn.</li>
<li><strong>Contactez directement les DRH, directeurs IT, marketing managers</strong> dans vos cibles. Message court, personnalise, valeur proposee.</li>
</ul>

<h2>3. Le reseau personnel et professionnel</h2>
<p>Les statistiques sont claires : la majorite des premieres missions freelance viennent du reseau existant. Vos anciens collegues, managers, camarades d'ecole, amis... Dites-leur que vous etes disponible !</p>
<ul>
<li>Envoyez un email de "lancement" a tous vos contacts professionnels</li>
<li>Reactiver des contacts LinkedIn dormants avec un message personnalise</li>
<li>Participez a des evenements de networking dans votre secteur</li>
<li>Rejoignez des associations professionnelles ou groupes de votre metier</li>
</ul>

<h2>4. Le cold emailing cible</h2>
<p>Le cold emailing, c'est contacter des prospects qui ne vous connaissent pas. C'est chronophage mais tres efficace si bien fait :</p>
<ul>
<li>Identifiez 20 a 30 entreprises cibles dans votre secteur</li>
<li>Trouvez le bon interlocuteur (via LinkedIn, Kaspr, Hunter.io)</li>
<li>Redigez un email court (5 phrases max), ultra-personnalise, centre sur leur probleme</li>
<li>Sequence de 3 emails maximum avec relances espacees de 5 jours</li>
</ul>
<p>Taux de reponse attendu : 5 a 15% si la cible et le message sont bons. Un CRM simple ou des outils comme <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> vous aideront a suivre vos prospects et devis.</p>

<h2>5. Votre site web et votre SEO</h2>
<p>Un site professionnel positionne sur vos mots-cles metier peut generer des leads en pilote automatique :</p>
<ul>
<li>Page d'accueil claire avec votre proposition de valeur et vos cas clients</li>
<li>Blog avec du contenu expert dans votre domaine</li>
<li>Temoignages et avis clients visibles</li>
<li>Formulaire de contact simple</li>
</ul>
<p>Le SEO prend 6 a 12 mois pour donner des resultats, mais c'est un investissement a long terme tres rentable.</p>

<h2>6. Sous-traitance et partenariats</h2>
<p>Un moyen souvent sous-estime : proposer vos services en sous-traitance a d'autres freelances ou a des agences. Les agences de communication, ESN (SSII), cabinets de conseil ont souvent besoin de ressources supplementaires et cherchent des freelances de confiance.</p>
<ul>
<li>Contactez les agences de votre secteur pour vous presenter</li>
<li>Rejoignez les communautes de freelances de votre metier</li>
<li>Proposez de la reciprocite : vous leur envoyez des clients qui ne correspondent pas a votre profil, ils vous envoient des missions</li>
</ul>

<h2>7. Les communautes et forums en ligne</h2>
<ul>
<li><strong>Slack/Discord de votre metier</strong> : rejoignez les communautes actives (FrenchTech, Design Systems France, communautes JS...)</li>
<li><strong>Reddit</strong> : r/freelance, r/digitalnomad pour les freelances internationaux</li>
<li><strong>Indie Hackers</strong> : pour les freelances et entrepreneurs digitaux</li>
<li><strong>Groupes Facebook</strong> professionnels de votre secteur</li>
</ul>
<p>La cle : contribuer d'abord, sans chercher a vendre. Votre expertise se verra naturellement.</p>

<h2>8. Les appels d'offres publics</h2>
<p>Les collectivites, administrations et entreprises publiques publient des appels d'offres auxquels vous pouvez repondre en tant que freelance (SASU ou EURL, pas en auto-entrepreneur pour les montants importants) :</p>
<ul>
<li>BOAMP (Bulletin Officiel des Annonces de Marches Publics)</li>
<li>Marchés publics.fr</li>
<li>Les appels d'offres des grandes villes et de l'Etat</li>
</ul>

<h2>9. Les evenements et conferences</h2>
<p>Etre visible en personne reste une strategie tres efficace :</p>
<ul>
<li>Conferences et salons de votre secteur</li>
<li>Meetups locaux (Tech, Design, Marketing...)</li>
<li>Proposez vous-meme de parler en conference ou webinar : c'est la meilleure visibility possible</li>
</ul>

<h2>10. YouTube et les reseaux sociaux</h2>
<p>Creer du contenu video ou social vous positionne comme expert et attire des clients inbound :</p>
<ul>
<li>YouTube : tutoriels, conseils, retours d'experience (longue echelle mais tres fort)</li>
<li>Twitter/X : partage de connaissances, participation aux conversations de votre secteur</li>
<li>Instagram : pour les metiers visuels (design, photo, video)</li>
<li>Threads : alternative emergente a Twitter</li>
</ul>

<h2>11. Les agences de placement et ESN</h2>
<p>Des societes specialisees placent des freelances chez leurs clients moyennant une commission (souvent 15 a 25% du TJM). C'est moins rentable mais zero effort de prospection :</p>
<ul>
<li>Michael Page, Robert Half (profils seniors)</li>
<li>ESN/SSII locales dans votre ville</li>
<li>Agences specialisees dans votre metier</li>
</ul>

<h2>12. La recommandation client (le graal)</h2>
<p>A terme, le meilleur canal d'acquisition client est la recommandation de vos clients satisfaits. C'est gratuit, qualifie et a fort taux de conversion. Pour y arriver :</p>
<ul>
<li>Livrez un travail excellent qui depasse les attentes</li>
<li>Demandez explicitement a vos clients satisfaits de vous recommander</li>
<li>Mettez en place un programme de parrainage (reduction sur la prochaine mission)</li>
<li>Demandez des temoignages ecrits et videos</li>
</ul>

<h2>Organiser sa prospection freelance</h2>
<p>La prospection, ca se gere comme un projet. Quelques bonnes pratiques :</p>
<ul>
<li><strong>Definissez votre ICP</strong> (Ideal Client Profile) : secteur, taille, localisation, probleme a resoudre</li>
<li><strong>Diversifiez vos canaux</strong> : ne misez pas tout sur Malt ou sur le reseau</li>
<li><strong>Fixez-vous des objectifs</strong> : X emails/semaine, Y posts LinkedIn/mois, Z meetings/mois</li>
<li><strong>Gerez votre pipeline</strong> avec un simple tableau ou CRM</li>
<li><strong>Tracez vos devis</strong> avec un logiciel comme <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> qui vous permet de convertir rapidement un prospect en client</li>
</ul>

<h2>FAQ : Trouver des clients freelance</h2>
<p><strong>Combien de temps faut-il pour trouver son premier client freelance ?</strong> Avec une strategie active (reseau + LinkedIn + plateforme), la plupart des freelances trouvent leur premier client en 2 a 8 semaines. Ceux qui ont un reseau professionnel etabli peuvent trouver en quelques jours.</p>
<p><strong>Quelle est la meilleure plateforme pour demarrer en freelance ?</strong> Malt est la reference en France pour commencer. Complementez avec LinkedIn pour construire votre presence a long terme. Upwork si vous visez les clients internationaux.</p>
<p><strong>Comment fixer mon tarif pour ne pas etre trop cher ni bradeur ?</strong> Consultez notre guide sur le <a href="/blog/taux-journalier-moyen-freelance">Taux Journalier Moyen (TJM) freelance</a> qui inclut une grille de tarifs par metier.</p>
<p><strong>Dois-je me specialiser ou rester generaliste pour trouver plus de clients ?</strong> La specialisation est generalement plus efficace : elle vous positionne comme expert, justifie un TJM plus eleve, et facilite le bouche-a-oreille. Un developpeur React senior trouve plus facilement que "un developpeur web".</p>
    `.trim(),
    date: '2026-11-12',
    category: 'Guides',
    readTime: 15,
    author: 'L\'equipe FacturationPro',
    image: '/blog/comment-trouver-clients-freelance.svg',
    tags: ['trouver clients', 'prospection freelance', 'Malt', 'LinkedIn', 'cold emailing', 'reseau'],
  },
  {
    slug: 'myunisoft-avis-test-complet',
    title: 'MyUnisoft 2026 : Avis Complet du Logiciel Comptable pour Experts-Comptables',
    excerpt: 'MyUnisoft avis 2026 : logiciel comptable cloud 100% francais pour cabinets EC et leurs clients. Collaboration temps reel, facturation electronique PDP, pour SASU/EURL.',
    date: '2026-11-13',
    readTime: 12,
    category: 'Avis logiciels',
    keywords: ['myunisoft avis', 'myunisoft logiciel comptable', 'myunisoft expert comptable', 'myunisoft tarif 2026', 'myunisoft vs pennylane', 'myunisoft avis 2026'],
    image: '/blog/myunisoft-avis-test-complet.svg',
    metaDescription: 'MyUnisoft avis 2026 : test complet du logiciel comptable cloud pour cabinets EC. Collaboration client-cabinet, facturation electronique PPF/PDP, pour SASU et EURL.',
    content: `
<h2>MyUnisoft en bref : notre verdict 2026</h2>
<div style="background:#f0fdf4;border-left:4px solid #22c55e;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,3/5</p>
  <p style="margin:0.5rem 0 0;color:#15803d;">Le logiciel comptable cloud prefere des cabinets EC modernes en France. Interface collaborative client-cabinet en temps reel, rapprochement automatique 90%+, PDP agreeee facturation electronique 2026. Acces uniquement via un cabinet partenaire.</p>
</div>

<h2>Presentation de MyUnisoft</h2>
<p>MyUnisoft est un logiciel de comptabilite cloud cree en 2019 par des experts-comptables francais. Sa particularite : il est concu d'abord pour les cabinets d'expertise comptable, et donne ensuite acces a leurs clients (entreprises, freelances, TPE/SASU/EURL) a une interface collaborative. C'est l'inverse de Pennylane ou Indy, qui partent du besoin des dirigeants et integrent une couche EC ensuite.</p>
<p>MyUnisoft est utilise par plus de 3 500 cabinets EC en France et couvre la comptabilite, la fiscalite, la facturation electronique et la collaboration client-cabinet en une seule plateforme 100% cloud.</p>

<h2>Tarifs MyUnisoft 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Acces</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Tarif</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Detail</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Cabinet EC</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#22c55e;">Sur devis</td>
      <td style="padding:9px 14px;">Abonnement par dossier client, tarification cabinet (non publiee)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Client du cabinet</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#22c55e;">Inclus</td>
      <td style="padding:9px 14px;">Acces client inclus dans la prestation du cabinet EC partenaire</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Tenue comptable globale</td>
      <td style="padding:9px 14px;text-align:center;">80-200 EUR/mois</td>
      <td style="padding:9px 14px;">Estimation cabinet EC avec tenue via MyUnisoft (inclut travail EC)</td>
    </tr>
  </tbody>
</table>
</div>
<p>MyUnisoft ne vend pas d'abonnement direct aux entreprises ou freelances : l'acces se fait obligatoirement via un cabinet EC partenaire. Le cout est integre dans la prestation globale de votre expert-comptable.</p>

<h2>Fonctionnalites en detail</h2>
<h3>Comptabilite complete et rapprochement automatique</h3>
<p>MyUnisoft couvre la chaine comptable complete : saisie multi-journaux, rapprochement bancaire automatique, grand livre, balance, bilan et compte de resultats. La synchronisation bancaire fonctionne avec les 150+ principaux etablissements francais (BNP, SG, CA, LCL, Boursorama, Qonto, Shine, etc.). Le moteur de reconnaissance d'ecritures atteint plus de 90% de suggestion correcte sur les operations recurrentes : votre EC valide en un clic plutot que de ressaisir.</p>

<h3>TVA et fiscalite automatisees</h3>
<p>MyUnisoft gere la TVA en temps reel : calcul automatique selon votre regime (mensuel/trimestriel), pre-remplissage des declarations CA3/CA12, et teledeclaration directe via la DGFiP. Les echeances fiscales (IS, CFE, TVA, acomptes) sont trackees dans un tableau de bord de vigilance. Pour une SASU ou EURL, c'est un gain de temps considerable pour votre EC : moins d'erreurs, cloture plus rapide.</p>

<h3>Facturation electronique PDP 2026</h3>
<p>MyUnisoft est agreeee PDP (Plateforme de Dematerialisation Partenaire) par la DGFiP pour l'obligation de facturation electronique 2026-2027. Les factures emises sont au format Factur-X, les factures recues sont traitees automatiquement, et le e-reporting vers l'administration est gere nativement. Pour les SASU et EURL assujetties a TVA, c'est l'une des solutions les mieux preparees.</p>

<h3>Espace client collaboratif en temps reel</h3>
<p>L'espace client MyUnisoft permet l'echange de documents avec son cabinet en temps reel : upload de justificatifs via l'app mobile (photo de ticket de caisse, facture fournisseur), validation d'ecritures en un clic, consultation du bilan et du compte de resultats en direct, messagerie interne cabinet-client. Les allers-retours par email sont reduits de 70-80% selon les cabinets utilisateurs.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>100% francais et conforme</strong> : concu par des EC francais, toutes normes locales respectees</li>
<li><strong>Rapprochement automatique 90%+</strong> : le meilleur taux du marche sur les operations recurrentes</li>
<li><strong>PDP agreeee facturation electronique 2026</strong> : parmi les solutions les mieux preparees</li>
<li><strong>Collaboration client-cabinet en temps reel</strong> : fin des emails avec pieces jointes</li>
<li><strong>Plus de 3 500 cabinets EC utilisateurs</strong> : ecosysteme large, support professionnel</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Acces uniquement via un cabinet EC partenaire</strong> : impossible en autonomie</li>
<li><strong>Tarif non transparent</strong> : integre dans la prestation EC, difficile a comparer</li>
<li><strong>App mobile limitee</strong> : l'experience desktop reste superieure</li>
<li><strong>Dependance au cabinet</strong> : si votre EC change de logiciel, vous changez aussi</li>
</ul>

<h2>Pour qui MyUnisoft est-il ideal ?</h2>
<ul>
<li><strong>SASU et EURL avec expert-comptable</strong> : la solution la plus complete pour les statuts complexes</li>
<li><strong>TPE en croissance</strong> qui cherchent un cabinet EC moderne avec outils collaboratifs</li>
<li><strong>Dirigeants qui veulent un acces direct a leur comptabilite</strong> sans changer de cabinet</li>
<li><strong>Toute entreprise dont le cabinet EC utilise MyUnisoft</strong> : ne cherchez pas plus loin</li>
</ul>
<p>Pour les auto-entrepreneurs en autonomie comptable, tournez-vous vers <a href="/blog/indy-avis-test-complet">Indy</a>, <a href="/blog/tiime-avis-test-complet">Tiime</a> ou <a href="/blog/pennylane-avis-test-complet">Pennylane</a>.</p>

<h2>Comparaison MyUnisoft vs solutions similaires</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#22c55e;">MyUnisoft</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;">Indy</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Acces direct freelance</td>
      <td style="padding:8px 12px;text-align:center;">Non (via EC)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#3b82f6;font-weight:600;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:8px 12px;text-align:center;color:#22c55e;font-weight:600;">Natif (3500+ cab.)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Bonne</td>
      <td style="padding:8px 12px;text-align:center;">Basique</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Facturation electronique PDP</td>
      <td style="padding:8px 12px;text-align:center;color:#22c55e;font-weight:600;">Oui (PDP agreee)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui (PDP agreee)</td>
      <td style="padding:8px 12px;text-align:center;">En cours</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:8px 12px;font-weight:600;">Tarif freelance solo</td>
      <td style="padding:8px 12px;text-align:center;">80-200 EUR/mois (EC)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">26 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;color:#3b82f6;font-weight:600;">9-29 EUR/mois</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">SASU/EURL avec EC</td>
      <td style="padding:8px 12px;text-align:center;">Independants + EC</td>
      <td style="padding:8px 12px;text-align:center;">AE autonome</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ MyUnisoft 2026</h2>
<p><strong>Un freelance peut-il utiliser MyUnisoft directement sans passer par un EC ?</strong> Non. MyUnisoft est exclusivement destine aux cabinets EC et leurs clients. L'acces se fait obligatoirement via un cabinet partenaire. Si vous gerez votre comptabilite en autonomie, tournez-vous vers <a href="/blog/indy-avis-test-complet">Indy</a>, <a href="/blog/tiime-avis-test-complet">Tiime</a> ou <a href="/blog/pennylane-avis-test-complet">Pennylane</a>.</p>
<p><strong>MyUnisoft est-il compatible avec la facturation electronique obligatoire 2026 ?</strong> Oui, MyUnisoft est agreeee PDP (Plateforme de Dematerialisation Partenaire) par la DGFiP. Les factures Factur-X, le e-reporting et l'archivage legal sont geres nativement. C'est l'une des solutions les mieux positionnees pour 2026.</p>
<p><strong>Quel est le prix de MyUnisoft pour un freelance ?</strong> Le tarif est integre dans la prestation de votre expert-comptable. Comptez 80 a 200 EUR/mois de tenue comptable globale selon le volume de pieces et le cabinet. L'acces client est inclus dans cet abonnement.</p>
<p><strong>Comment savoir si mon expert-comptable utilise MyUnisoft ?</strong> Demandez-lui directement. Environ 3 500 cabinets utilisent MyUnisoft en France. Si votre EC n'est pas utilisateur mais que vous souhaitez en changer, MyUnisoft propose un annuaire de cabinets partenaires sur leur site.</p>

<p>Renseignez-vous aupres de votre expert-comptable, ou demandez une demo directement sur <a href="https://www.myunisoft.fr/demande-demo?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored noopener">myunisoft.fr</a>.</p>
<p>La <a href="/comparatif/myunisoft">fiche comparatif MyUnisoft</a> donne le positionnement et les tarifs relevés, avec les autres logiciels du <a href="/barometre-prix">baromètre des prix</a>.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-sasu',
    title: 'Meilleur logiciel de facturation pour SASU 2026 : comparatif complet',
    excerpt: 'SASU : quel logiciel de facturation choisir en 2026 ? Comparatif Pennylane, Indy, Tiime, Sellsy. Fonctionnalites SASU, gestion TVA, IR/IS, bilan : on fait le tour.',
    date: '2026-11-13',
    readTime: 11,
    category: 'Guides',
    keywords: ['logiciel facturation SASU', 'meilleur logiciel SASU', 'facturation SASU 2026', 'comptabilite SASU freelance'],
    image: '/blog/logiciel-facturation-sasu.svg',
    content: `
<h2>Logiciel de facturation SASU : les specificites a prendre en compte</h2>
<p>Une SASU (Societe par Actions Simplifiee Unipersonnelle) est le statut favori des freelances en 2026. Mais elle implique des obligations comptables bien plus lourdes qu'une micro-entreprise : comptabilite d'engagement (et non de caisse), declaration de TVA, bilan annuel, liasse fiscale IS... Le choix du logiciel de facturation est donc crucial.</p>
<p>Les 4 criteres cles pour une SASU :</p>
<ul>
<li><strong>Comptabilite d'engagement</strong> : enregistrement a la date de facturation, pas de paiement</li>
<li><strong>Gestion de la TVA</strong> : declaration CA3 mensuelle ou trimestrielle</li>
<li><strong>Collaboration expert-comptable</strong> : votre EC doit pouvoir acceder aux donnees</li>
<li><strong>Conformite facturation electronique</strong> : obligation progressive 2026-2027</li>
</ul>

<h2>Comparatif logiciels facturation SASU 2026</h2>
<h3>1. Pennylane : le meilleur pour SASU avec EC integre</h3>
<p>Pennylane est probablement la solution la plus adaptee aux SASU en 2026. Son positionnement "comptabilite + facturation tout-en-un" correspond exactement aux besoins : creation de devis/factures conformes, synchronisation bancaire, TVA automatique, et surtout un espace de collaboration avec votre expert-comptable. L'EC voit vos donnees en temps reel et peut valider les ecritures directement.</p>
<ul>
<li>Tarif : a partir de 29 EUR/mois (plan Essentiel), 49 EUR/mois avec TVA auto (plan Plus)</li>
<li>Avantage SASU : excellent pour la relation EC, TVA automatisee, bilan facilite</li>
<li>Inconvenient : prix plus eleve que les alternatives simples</li>
</ul>
<p>Essayer <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener">Pennylane gratuitement 1 mois</a></p>

<h3>2. Indy : le bon rapport qualite/prix pour SASU simple</h3>
<p>Indy est une solution franco-francaise qui a beaucoup evolue pour satisfaire les SASU. Son plan Pro (29 EUR/mois) couvre la facturation, la synchronisation bancaire, la declaration de TVA et meme la liasse fiscale en option. L'interface est tres accessible pour un non-comptable.</p>
<ul>
<li>Tarif : 29 EUR/mois en autonomie, 69 EUR/mois avec expert-comptable inclus</li>
<li>Avantage SASU : liasse fiscale guidee, aide comptable integree, tres francais</li>
<li>Inconvenient : moins adapte que Pennylane si votre EC a ses propres outils</li>
</ul>
<p>Decouvrir <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored noopener">Indy pour votre SASU</a></p>

<h3>3. Tiime : la solution economique pour debuter en SASU</h3>
<p>Tiime est une tres bonne option pour les jeunes SASU avec un budget serre. Son plan Starter (12 EUR/mois) permet de gerer la facturation et de synchroniser son compte bancaire. Tiime s'integre nativement avec de nombreux cabinets EC francais via l'ecosysteme Tiime Accounts.</p>
<ul>
<li>Tarif : 12 EUR/mois (Starter), 22 EUR/mois (Pro avec TVA)</li>
<li>Avantage SASU : prix tres competitif, bonne integration cabinets EC francais</li>
<li>Inconvenient : fonctionnalites avancees limitees sur les plans bas de gamme</li>
</ul>
<p>Tester <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored noopener">Tiime gratuitement</a></p>

<h3>4. Sellsy : la solution complete pour SASU avec salaries</h3>
<p>Si votre SASU grossit et que vous avez des salaries ou un pipeline commercial a gerer, Sellsy devient pertinent. C'est une solution CRM + facturation + comptabilite complete. Plus chere, mais tres puissante pour les SASU qui depassent le stade du freelance solo.</p>
<ul>
<li>Tarif : a partir de 29 EUR/mois (facturation seule), jusqu'a 299 EUR/mois (suite complete)</li>
<li>Avantage SASU : CRM integre, gestion des devis/commandes/factures en chaine</li>
<li>Inconvenient : sur-dimensionne et cher pour un freelance solo</li>
</ul>

<h2>Quelle solution choisir pour votre SASU ?</h2>
<p>Notre recommandation selon votre situation :</p>
<ul>
<li><strong>Demarrage / budget serre</strong> : Tiime (12 EUR/mois) ou Indy (29 EUR/mois)</li>
<li><strong>SASU avec EC partenaire</strong> : Pennylane (si votre EC l'utilise) ou MyUnisoft (si votre cabinet est sur cet outil)</li>
<li><strong>SASU en croissance (salaries, commercial)</strong> : Sellsy ou Pennylane Business</li>
<li><strong>Priorite autonomie + guidance comptable</strong> : Indy (liasse fiscale guidee, EC optionnel)</li>
</ul>

<h2>Obligations comptables SASU : ce que votre logiciel doit gerer</h2>
<p>Une SASU doit tenir une <strong>comptabilite d'engagement</strong> : les produits sont enregistres a la date de la facture, pas du paiement. C'est different de la comptabilite de caisse autorisee en micro-entreprise. Votre logiciel doit donc :</p>
<ul>
<li>Generer des factures conformes avec mentions obligatoires (numero SIREN, TVA si applicable, conditions de paiement)</li>
<li>Synchroniser les mouvements bancaires et les pointer avec les factures</li>
<li>Calculer et declarer la TVA (CA3 mensuelle ou trimestrielle)</li>
<li>Produire les etats comptables necessaires au bilan annuel (votre EC peut le faire depuis les donnees)</li>
</ul>
<p>Consultez notre guide sur les <a href="/blog/mentions-obligatoires-facture-france">mentions obligatoires sur une facture en France</a> pour vous assurer de la conformite de vos factures SASU.</p>

<h2>FAQ : Logiciel de facturation pour SASU</h2>
<p><strong>Une SASU est-elle obligee d'avoir un expert-comptable ?</strong> Non, ce n'est pas une obligation legale. En revanche, la comptabilite d'une SASU est complexe (bilan, IS, liasse fiscale), et la grande majorite des SASU font appel a un EC. Des solutions comme Indy proposent une alternative a mi-chemin avec une guidance comptable integree.</p>
<p><strong>Quel est le meilleur logiciel de facturation gratuit pour une SASU ?</strong> Il n'existe pas de solution vraiment gratuite et complete pour une SASU. Tiime propose le plan le moins cher (12 EUR/mois). Certains logiciels ont des periodes d'essai gratuites (1 mois chez Pennylane, 30 jours chez Indy).</p>
<p><strong>Un auto-entrepreneur peut-il devenir SASU avec le meme logiciel ?</strong> Certains logiciels comme Indy et Pennylane accompagnent la transition. En revanche, les donnees ne sont pas toujours transposables directement : la comptabilite d'engagement demarre de zero a la date de creation de la SASU.</p>
<p><strong>La facturation electronique s'applique-t-elle aux SASU ?</strong> Oui, les SASU sont soumises a l'obligation de facturation electronique B2B qui se deploie progressivement entre 2026 et 2027. Les logiciels mentionnes dans cet article sont tous en train de se mettre en conformite. Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide sur la facturation electronique 2026</a>.</p>
    `.trim(),
  },
  {
    slug: 'pennylane-vs-indy',
    title: 'Pennylane vs Indy 2026 : lequel choisir pour votre freelance ?',
    excerpt: 'Pennylane ou Indy ? Comparatif complet des deux leaders de la facturation/comptabilite freelance en France. Tarifs, fonctionnalites, tableau comparatif et scenarios d\'usage : on tranche.',
    date: '2026-11-13',
    readTime: 12,
    category: 'Comparatifs',
    keywords: ['pennylane vs indy', 'indy vs pennylane', 'comparatif pennylane indy', 'meilleur logiciel freelance 2026', 'pennylane ou indy', 'indy ou pennylane'],
    image: '/blog/pennylane-vs-indy.svg',
    content: `
<h2>Pennylane vs Indy : deux approches differentes de la comptabilite freelance</h2>
<p>Pennylane et Indy sont les deux solutions les plus populaires parmi les freelances francais en 2026. Ils visent le meme public (independants, SASU, EURL, TPE) mais avec des philosophies differentes : Pennylane est oriente "collaboration avec l'expert-comptable", tandis qu'Indy mise sur "l'autonomie du dirigeant avec une guidance integree".</p>
<p>Dans ce comparatif, on passe en revue les tarifs 2026, les fonctionnalites cles, les avantages et limites de chaque solution, pour vous aider a choisir sans perdre de temps.</p>

<h2>Tableau comparatif Pennylane vs Indy 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#4f46e5;">Indy</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Tarif de base</td>
      <td style="padding:9px 14px;text-align:center;">29 EUR/mois</td>
      <td style="padding:9px 14px;text-align:center;">29 EUR/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Essai gratuit</td>
      <td style="padding:9px 14px;text-align:center;">14 jours</td>
      <td style="padding:9px 14px;text-align:center;">30 jours</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Facturation conforme</td>
      <td style="padding:9px 14px;text-align:center;">Oui</td>
      <td style="padding:9px 14px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Synchro bancaire</td>
      <td style="padding:9px 14px;text-align:center;">Oui (200+ banques)</td>
      <td style="padding:9px 14px;text-align:center;">Oui (principales banques)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Declaration TVA</td>
      <td style="padding:9px 14px;text-align:center;">Oui (plan Plus+)</td>
      <td style="padding:9px 14px;text-align:center;">Oui (plan Pro+)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Collaboration expert-comptable</td>
      <td style="padding:9px 14px;text-align:center;color:#059669;font-weight:600;">Avancee</td>
      <td style="padding:9px 14px;text-align:center;">Basique</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Liasse fiscale guidee</td>
      <td style="padding:9px 14px;text-align:center;">Non (via EC)</td>
      <td style="padding:9px 14px;text-align:center;color:#4f46e5;font-weight:600;">Oui (plan Pro)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Application mobile</td>
      <td style="padding:9px 14px;text-align:center;">iOS + Android</td>
      <td style="padding:9px 14px;text-align:center;">iOS + Android</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Multi-utilisateurs</td>
      <td style="padding:9px 14px;text-align:center;color:#059669;font-weight:600;">Oui (Business+)</td>
      <td style="padding:9px 14px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Facturation electronique 2026</td>
      <td style="padding:9px 14px;text-align:center;">En cours</td>
      <td style="padding:9px 14px;text-align:center;">En cours</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Note utilisateurs (Trustpilot)</td>
      <td style="padding:9px 14px;text-align:center;">4,2/5</td>
      <td style="padding:9px 14px;text-align:center;">4,4/5</td>
    </tr>
  </tbody>
</table>
</div>

<h2>Comparaison des tarifs 2026 en detail</h2>
<p><strong>Pennylane :</strong></p>
<ul>
<li>Essentiel : 29 EUR/mois (facturation + tableau de bord financier)</li>
<li>Plus : 49 EUR/mois (+ TVA automatique + tresorerie avancee)</li>
<li>Business : 79 EUR/mois (+ collaboration EC avancee + multi-utilisateurs)</li>
<li>Expert : tarif sur devis (EC integre inclus)</li>
</ul>
<p><strong>Indy :</strong></p>
<ul>
<li>Solo : 29 EUR/mois (facturation + compta de base + synchro bancaire)</li>
<li>Pro : 39 EUR/mois (+ TVA + liasse fiscale guidee)</li>
<li>Expert : 69 EUR/mois (+ expert-comptable certifie inclus)</li>
</ul>
<p>Les tarifs sont proches sur les plans de base. Indy l'emporte sur le rapport qualite/prix des plans intermediaires (Pro 39 vs Plus 49 chez Pennylane pour des fonctionnalites similaires).</p>

<h2>Comparaison des fonctionnalites cles</h2>
<h3>Facturation et devis</h3>
<p>Les deux solutions proposent une facturation conforme avec toutes les mentions obligatoires legales francaises (numero de SIREN, mentions TVA, conditions de paiement, penalites de retard). Pennylane a un editeur de devis/factures plus complet avec personnalisation poussee et templates professionnels. Indy est plus simple et guide, ideal pour un debutant qui ne veut pas passer de temps a parametrer son outil.</p>
<h3>Synchronisation bancaire</h3>
<p>Les deux integrent les grandes banques francaises via Open Banking (DSP2). Pennylane supporte plus de 200 etablissements dont les banques pro (Qonto, Shine, Finom, Revolut Business). Indy couvre toutes les banques principales. Pour une structure avec plusieurs comptes bancaires, Pennylane est plus complet.</p>
<h3>TVA et fiscalite</h3>
<p>Indy a un avantage ici : la declaration de TVA est tres guidee, avec des ecrans explicatifs adaptes au non-comptable. Pennylane est plus puissant pour les situations complexes (TVA sur les debits/encaissements, regimes speciaux, deductions particulieres). Pour un freelance standard, les deux couvrent parfaitement les besoins.</p>
<h3>Collaboration avec l'expert-comptable</h3>
<p>Pennylane est clairement superieur sur ce point. L'espace de collaboration EC est son coeur de metier : votre EC valide les ecritures en temps reel, prepare le bilan depuis la plateforme, et vous alerte en cas d'anomalie. Plus de 15 000 experts-comptables utiliseraient Pennylane en France. Indy propose aussi un espace EC, mais moins developpe.</p>
<h3>Liasse fiscale et bilan</h3>
<p>Indy est unique en proposant une aide guidee pour produire sa liasse fiscale en quasi-autonomie (plan Pro). C'est une vraie distinction : pour un freelance qui veut reduire sa dependance a l'EC et matriser sa comptabilite de bout en bout, Indy est plus pedagogique. Pennylane laisse cette partie a votre expert-comptable.</p>

<h2>Pour qui choisir Pennylane ou Indy ?</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.5rem 0;">
  <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:1rem;">
    <p style="font-weight:700;color:#065f46;margin:0 0 0.75rem;">Choisissez Pennylane si...</p>
    <ul style="margin:0;padding-left:1.25rem;color:#374151;">
      <li>Vous travaillez avec un EC et voulez une collaboration fluide</li>
      <li>Votre structure grandit (2-5 personnes)</li>
      <li>Vous avez des besoins de reporting avances</li>
      <li>Vous preferez un outil premium bien fini</li>
    </ul>
  </div>
  <div style="background:#ede9fe;border:1px solid #c4b5fd;border-radius:12px;padding:1rem;">
    <p style="font-weight:700;color:#4c1d95;margin:0 0 0.75rem;">Choisissez Indy si...</p>
    <ul style="margin:0;padding-left:1.25rem;color:#374151;">
      <li>Vous demarrez en independant avec un budget serre</li>
      <li>Vous voulez comprendre votre comptabilite</li>
      <li>Vous preferez le meilleur rapport qualite/prix</li>
      <li>Vous voulez gerer votre liasse fiscale seul</li>
    </ul>
  </div>
</div>

<h2>Notre verdict : Pennylane vs Indy</h2>
<p><strong>Choisissez Pennylane</strong> si vous travaillez avec un expert-comptable et voulez une collaboration fluide, si votre structure est en croissance et vous avez des besoins de reporting avances, ou si vous etes pret a payer un peu plus pour une solution premium.</p>
<p><strong>Choisissez Indy</strong> si vous etes a la recherche du meilleur rapport qualite/prix, si vous souhaitez comprendre votre comptabilite et garder le controle, ou si vous demarrez en independant avec un budget serre.</p>
<p>Les deux sont excellents. Profitez de leurs periodes d'essai gratuites pour tester :</p>
<ul>
<li><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener">Essayer Pennylane gratuitement 14 jours</a></li>
<li><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored noopener">Essayer Indy gratuitement 30 jours</a></li>
</ul>
<p>Pour aller plus loin, consultez aussi notre <a href="/comparatif/indy-vs-pennylane">comparatif Indy vs Pennylane en detail</a> ou notre <a href="/comparatif">comparatif global des 8 logiciels de facturation freelance</a>.</p>

<h2>FAQ : Pennylane vs Indy</h2>
<p><strong>Pennylane est-il vraiment meilleur qu'Indy ?</strong> Ca depend de votre usage. Pennylane est superieur pour la collaboration avec un expert-comptable et les fonctionnalites avancees (multi-utilisateurs, reporting). Indy est meilleur pour l'autonomie et le rapport qualite/prix. Les deux sont d'excellentes solutions et vont continuer a evoluer.</p>
<p><strong>Indy est-il gratuit ?</strong> Non, Indy n'est pas gratuit. Il propose un essai gratuit de 30 jours, puis les plans demandent a partir de 29 EUR/mois. Certaines fonctionnalites de base (creation de factures) peuvent etre testees gratuitement pendant la periode d'essai.</p>
<p><strong>Peut-on migrer facilement d'Indy vers Pennylane (ou vice versa) ?</strong> Oui, les deux proposent des exports de donnees (CSV, PDF). La migration comptable doit se faire au debut d'un exercice fiscal pour simplifier les choses. Votre EC peut vous accompagner sur la cloture et la reprise de donnees.</p>
<p><strong>Indy et Pennylane sont-ils conformes a la facturation electronique 2026 ?</strong> Oui, les deux sont en cours de mise en conformite avec les nouvelles obligations de facturation electronique entre entreprises (B2B). Consultez notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a> pour tout comprendre.</p>
<p><strong>Quelle solution choisir pour une SASU ?</strong> Pour une SASU, Pennylane est souvent recommande car il facilite la collaboration avec un expert-comptable, indispensable pour gerer les obligations comptables d'une SASU (depot des comptes, IS, etc.). Indy convient aussi, surtout si vous avez un EC partenaire deja sur la plateforme.</p>
    `.trim(),
    metaDescription: 'Pennylane vs Indy 2026 : tableau comparatif complet, tarifs, fonctionnalites et scenarios d\'usage pour choisir le meilleur logiciel de comptabilite freelance.',
  },
  {
    slug: 'axonaut-avis-test-complet',
    title: 'Axonaut avis 2026 : test complet du CRM-ERP pour freelances et TPE',
    excerpt: 'Axonaut avis 2026 : CRM-ERP tout-en-un 100% francais pour freelances et TPE. Tarifs degressifs 49-199 EUR/mois, pipeline kanban, projets, facturation et compta dans un seul outil.',
    date: '2026-11-13',
    readTime: 13,
    category: 'Avis logiciels',
    keywords: ['axonaut avis', 'axonaut test', 'axonaut crm', 'axonaut freelance', 'axonaut tarif', 'axonaut avis 2026', 'axonaut vs pennylane', 'axonaut vs sellsy'],
    image: '/blog/axonaut-avis-test-complet.svg',
    metaDescription: 'Axonaut avis 2026 : test complet du CRM-ERP tout-en-un pour freelances et TPE. Tarifs, fonctionnalites, comparaison Sellsy et Pennylane. Notre verdict 4,2/5.',
    content: `
<h2>Axonaut en bref : notre verdict 2026</h2>
<div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Note globale : 4,2/5</p>
  <p style="margin:0.5rem 0 0;color:#92400e;">CRM-ERP tout-en-un 100% francais pour freelances consultants et TPE 2-15 personnes. Pipeline kanban, facturation, projets et compta dans un seul outil. Meilleur rapport fonctionnalites/prix pour les agences et cabinets de conseil.</p>
</div>

<h2>Presentation d'Axonaut</h2>
<p>Axonaut est un logiciel CRM-ERP francais tout-en-un cree en 2017 a Toulouse. Il s'adresse aux freelances, independants et TPE (1 a 50 salaries) qui veulent gerer toute leur activite depuis un seul outil : prospection, devis, facturation, comptabilite, gestion de projets, ticketing et ressources humaines. C'est son positionnement unique : la ou Pennylane ou Indy se concentrent sur la comptabilite, Axonaut ambitionne de couvrir tout le back-office d'une petite entreprise.</p>
<p>Axonaut est utilise par plus de 10 000 freelances et TPE en France, avec un focus marque sur les agences, les cabinets de conseil et les ESN de petite taille qui facturent au temps passe.</p>

<h2>Tarifs Axonaut 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#fef9ec;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #fde68a;font-weight:700;">Equipe</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #fde68a;font-weight:700;">Mensuel</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #fde68a;font-weight:700;">Annuel</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #fde68a;font-weight:700;">Inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #fef9ec;">
      <td style="padding:9px 14px;font-weight:600;">1 utilisateur</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#f59e0b;">69,99 EUR</td>
      <td style="padding:9px 14px;text-align:center;font-weight:600;color:#d97706;">49,99 EUR</td>
      <td style="padding:9px 14px;">Toutes fonctionnalites</td>
    </tr>
    <tr style="background:#fffbeb;border-bottom:1px solid #fef9ec;">
      <td style="padding:9px 14px;font-weight:600;">2 utilisateurs</td>
      <td style="padding:9px 14px;text-align:center;">109,99 EUR</td>
      <td style="padding:9px 14px;text-align:center;">79,99 EUR</td>
      <td style="padding:9px 14px;">Toutes fonctionnalites</td>
    </tr>
    <tr style="border-bottom:1px solid #fef9ec;">
      <td style="padding:9px 14px;font-weight:600;">3-5 utilisateurs</td>
      <td style="padding:9px 14px;text-align:center;">149,99 EUR</td>
      <td style="padding:9px 14px;text-align:center;">109,99 EUR</td>
      <td style="padding:9px 14px;">Toutes fonctionnalites</td>
    </tr>
    <tr style="background:#fffbeb;">
      <td style="padding:9px 14px;font-weight:600;">6-10 utilisateurs</td>
      <td style="padding:9px 14px;text-align:center;">199,99 EUR</td>
      <td style="padding:9px 14px;text-align:center;">149,99 EUR</td>
      <td style="padding:9px 14px;">Toutes fonctionnalites</td>
    </tr>
  </tbody>
</table>
</div>
<p>Toutes les fonctionnalites sont incluses dans le plan unique, sans module supplementaire. Essai gratuit 15 jours sans carte bancaire.</p>

<h2>Fonctionnalites en detail</h2>
<h3>CRM et pipeline commercial kanban</h3>
<p>Axonaut propose un CRM complet avec gestion des contacts, des opportunites commerciales, et un pipeline visuel en kanban. Chaque prospect est tracke avec l'historique complet des interactions, les documents envoyes, et les prochaines actions. Les relances peuvent etre automatisees avec des sequences d'emails. Pour un freelance qui gere 10 a 50 prospects simultanement, c'est un gain de temps considerable par rapport a un tableau Excel.</p>

<h3>Devis, facturation et signatures electroniques</h3>
<p>Creation de devis et factures conformes aux normes francaises, numerotation automatique, gestion des avoirs. Les devis se signent en ligne directement depuis Axonaut : le client recoit un lien, il signe, et la signature est archivee automatiquement. L'editeur de documents est fonctionnel sans etre le plus elegant du marche.</p>

<h3>Gestion de projets et time-tracking</h3>
<p>Module de gestion de taches et projets avec suivi du temps passe, Gantt, assignation aux collaborateurs, et lien direct avec la facturation. Le workflow est: vous gerez un projet, vous loggez les heures, Axonaut genere la facture automatiquement. Les agences qui facturent au temps passe gagnent 2 a 3 heures par semaine sur l'administration.</p>

<h3>Comptabilite et tresorerie</h3>
<p>Tableau de bord de tresorerie, suivi des depenses, gestion de la TVA (collectee et deductible), export FEC pour l'expert-comptable. Moins avance qu'Indy ou Pennylane sur la comptabilite pure, mais suffisant pour une TPE sans EC au quotidien ou avec un EC externe qui travaille sur le FEC.</p>

<h3>Helpdesk, RH et notes de frais</h3>
<p>Module de support client avec gestion des tickets par email. Gestion basique des conges, notes de frais et contrats salaries. Suffisant pour une TPE de 2 a 10 personnes sans remplacer un vrai SIRH.</p>

<h2>Points forts et points faibles</h2>
<h3>Ce qui nous a convaincus</h3>
<ul>
<li><strong>Tout-en-un vraiment complet</strong> : CRM + facturation + projets + compta + RH dans un seul outil</li>
<li><strong>100% francais</strong> : normes fiscales et sociales francaises, support en francais</li>
<li><strong>Rapport qualite-prix excellent pour les TPE</strong> : a 2-3 utilisateurs, moins cher que CRM + compta separes</li>
<li><strong>Support client reactif</strong> : reponse en moins de 24h, equipe disponible par chat</li>
<li><strong>Time-tracking + facturation lies</strong> : ideal pour les agences et consultants au temps passe</li>
</ul>
<h3>Ce qui peut freiner</h3>
<ul>
<li><strong>Interface dense</strong> : courbe d'apprentissage reelle, surtout venant d'un outil simple</li>
<li><strong>Comptabilite moins avancee</strong> : ne remplace pas Pennylane ou Indy pour une compta poussee avec EC</li>
<li><strong>Prix eleve pour un solo</strong> : 49,99 EUR/mois en annuel vs 29 EUR pour Pennylane Essentiel</li>
<li><strong>App mobile basique</strong> : experience web nettement superieure</li>
</ul>

<h2>Pour qui Axonaut est-il ideal ?</h2>
<ul>
<li><strong>Freelances consultants multi-clients</strong> qui ont besoin d'un CRM pour tracker leurs prospects</li>
<li><strong>TPE 2-15 personnes</strong> qui veulent centraliser leur back-office sans accumuler les SaaS</li>
<li><strong>Agences, cabinets de conseil, ESN</strong> qui facturent au temps passe et veulent lier projets et facturation</li>
<li><strong>Independants avec pipeline commercial actif</strong> : plusieurs devis en cours, suivi de prospects regulier</li>
</ul>
<p>Axonaut est moins adapte pour les auto-entrepreneurs avec peu de clients (optez pour <a href="/blog/freebe-avis-test-complet">Freebe</a> ou <a href="/blog/tiime-avis-test-complet">Tiime</a>) et pour ceux qui privilegient la comptabilite avancee avec EC (<a href="/blog/pennylane-avis-test-complet">Pennylane</a> s'impose).</p>

<h2>Comparaison Axonaut vs alternatives</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#fef9ec;">
      <th style="padding:9px 12px;text-align:left;border-bottom:2px solid #fde68a;font-weight:700;">Critere</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #fde68a;font-weight:700;color:#f59e0b;">Axonaut</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #fde68a;font-weight:700;color:#a855f7;">Sellsy</th>
      <th style="padding:9px 12px;text-align:center;border-bottom:2px solid #fde68a;font-weight:700;color:#059669;">Pennylane</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #fef9ec;">
      <td style="padding:8px 12px;font-weight:600;">CRM natif</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui (+ avance)</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="background:#fffbeb;border-bottom:1px solid #fef9ec;">
      <td style="padding:8px 12px;font-weight:600;">Gestion projets + temps</td>
      <td style="padding:8px 12px;text-align:center;color:#f59e0b;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui</td>
      <td style="padding:8px 12px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #fef9ec;">
      <td style="padding:8px 12px;font-weight:600;">Facturation electronique PDP</td>
      <td style="padding:8px 12px;text-align:center;">En cours</td>
      <td style="padding:8px 12px;text-align:center;color:#a855f7;font-weight:600;">Oui (PDP agreee)</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">Oui (PDP agreee)</td>
    </tr>
    <tr style="background:#fffbeb;border-bottom:1px solid #fef9ec;">
      <td style="padding:8px 12px;font-weight:600;">Tarif solo (annuel)</td>
      <td style="padding:8px 12px;text-align:center;">49,99 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;">39 EUR/mois</td>
      <td style="padding:8px 12px;text-align:center;color:#059669;font-weight:600;">26 EUR/mois</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:8px 12px;text-align:center;">Agences + conseil</td>
      <td style="padding:8px 12px;text-align:center;">PME B2B 5-50p</td>
      <td style="padding:8px 12px;text-align:center;">Solo + EC</td>
    </tr>
  </tbody>
</table>
</div>

<h2>FAQ Axonaut 2026</h2>
<p><strong>Axonaut est-il adapte aux auto-entrepreneurs ?</strong> Oui, mais c'est surdimensionne si vous faites peu de facturation. Freebe ou Tiime sont suffisants et moins chers. Si vous avez aussi un besoin CRM actif pour gerer des prospects, Axonaut devient tres pertinent.</p>
<p><strong>Axonaut remplace-t-il un expert-comptable ?</strong> Non. Axonaut aide a tenir votre comptabilite de facon simplifiee mais ne remplace pas les conseils d'un EC. L'export FEC permet a votre EC externe de travailler dessus facilement.</p>
<p><strong>Axonaut est-il conforme a la facturation electronique 2026 ?</strong> Axonaut est en cours de mise en conformite. Pour les entreprises avec obligation PDP immediate, Sellsy ou Pennylane sont plus avances. Consultez leur site pour les derniers details ou notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a>.</p>
<p><strong>Axonaut vs Sellsy : comment choisir ?</strong> Axonaut est ideal pour les agences et TPE qui ont besoin d'un outil tout-en-un accessible et simple. Sellsy est plus adapte aux PME B2B avec des cycles commerciaux longs qui ont besoin d'un CRM plus avance et de la conformite PDP immediate.</p>

<p>Essayez Axonaut gratuitement 15 jours sur <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored noopener">axonaut.com</a>. Pour comparer avec d'autres solutions, consultez notre <a href="/comparatif">comparatif des logiciels de facturation</a>.</p>
    `.trim(),
  },
  {
    slug: 'freebe-vs-pennylane',
    title: 'Freebe vs Pennylane 2026 : comparatif pour freelances et creatifs',
    excerpt: 'Freebe ou Pennylane pour votre activite freelance ? Comparatif complet : tarifs, fonctionnalites, profils adaptes. On vous aide a choisir le bon outil.',
    date: '2026-11-13',
    readTime: 9,
    category: 'Comparatifs',
    keywords: ['freebe vs pennylane', 'pennylane vs freebe', 'comparatif freebe pennylane', 'logiciel facturation creatif'],
    image: '/blog/freebe-vs-pennylane.svg',
    content: `
<h2>Freebe vs Pennylane : deux philosophies tres differentes</h2>
<p>Freebe et Pennylane s'adressent tous deux aux freelances et independants francais, mais avec des approches radicalement differentes. Freebe est ne pour les freelances creatifs (graphistes, photographes, developpeurs, consultants) qui veulent une gestion simple et rapide. Pennylane est une plateforme comptable complete, pensee pour les freelances et TPE qui travaillent avec un expert-comptable et ont des besoins financiers evolutifs.</p>

<h2>Comparaison des tarifs 2026</h2>
<p><strong>Freebe :</strong></p>
<ul>
<li>Starter : 9,90 EUR/mois (facturation, devis, contacts)</li>
<li>Pro : 14,90 EUR/mois (+ automatisations, signatures electroniques, relances auto)</li>
<li>Business : 24,90 EUR/mois (+ portefeuille clients multiple, multi-projets)</li>
</ul>
<p><strong>Pennylane :</strong></p>
<ul>
<li>Essentiel : 29 EUR/mois</li>
<li>Plus : 49 EUR/mois</li>
<li>Business : 79 EUR/mois</li>
<li>Expert : tarif sur devis (EC inclus)</li>
</ul>
<p>Freebe est sensiblement moins cher. Pour un freelance en debut d'activite ou avec peu de volume de facturation, l'ecart est significatif (9,90 EUR vs 29 EUR/mois).</p>

<h2>Freebe : points forts</h2>
<ul>
<li><strong>Interface ultra-simple</strong> : onboarding en 5 minutes, premiere facture en moins de 10 minutes. Freebe est fait pour les non-comptables.</li>
<li><strong>Design soigne</strong> : les devis et factures Freebe sont beaux par defaut. Tres apprecie par les creatifs qui soignent leur image.</li>
<li><strong>Gestion de portefeuille clients et projets</strong> : vision claire de chaque client, chaque mission, chaque devis en cours. Parfait pour les freelances multi-clients.</li>
<li><strong>Signatures electroniques</strong> : les devis se signent en ligne, sans sortir de l'outil.</li>
<li><strong>Suivi des temps</strong> : module de time-tracking integre pour facturer au reel.</li>
<li><strong>Tarif tres competitif</strong> : le moins cher des logiciels specialises freelance du marche.</li>
</ul>

<h2>Freebe : limites</h2>
<ul>
<li>Pas de synchronisation bancaire (pas de rapprochement automatique debit/credit)</li>
<li>Comptabilite basique : pas de declaration TVA integree, pas de bilan, pas de collaboration EC native</li>
<li>Non adapte aux SASU/EURL qui veulent une vraie comptabilite integree</li>
</ul>

<h2>Pennylane : points forts</h2>
<ul>
<li><strong>Synchronisation bancaire complete</strong> : toutes les transactions sont automatiquement categorisees et reconciliees.</li>
<li><strong>TVA entierement automatisee</strong> : calcul, declaration, paiement guide. Zero risque d'erreur.</li>
<li><strong>Collaboration expert-comptable native</strong> : votre EC acces directement a vos donnees en temps reel, valide les ecritures, prepare le bilan.</li>
<li><strong>Reporting financier avance</strong> : tableau de bord P&L, tresorerie previsionnelle, suivi des creances.</li>
<li><strong>Adapte aux SASU et structures en croissance</strong> : Pennylane scale avec vous, de l'auto-entrepreneur a la PME.</li>
</ul>

<h2>Pennylane : limites</h2>
<ul>
<li>Beaucoup plus cher que Freebe (3x a 5x selon les plans)</li>
<li>Interface plus dense, courbe d'apprentissage plus importante</li>
<li>Moins beau visuellement sur les devis/factures</li>
<li>Overkill pour un freelance qui veut juste facturer et envoyer des devis</li>
</ul>

<h2>Tableau comparatif Freebe vs Pennylane 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.95rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Freebe</th>
      <th style="padding:10px 14px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Tarif de base</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">9,90 EUR/mois</td>
      <td style="padding:9px 14px;text-align:center;">29 EUR/mois</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Essai gratuit</td>
      <td style="padding:9px 14px;text-align:center;">30 jours</td>
      <td style="padding:9px 14px;text-align:center;">14 jours</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Facturation conforme</td>
      <td style="padding:9px 14px;text-align:center;">Oui</td>
      <td style="padding:9px 14px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Design des factures</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">Excellent</td>
      <td style="padding:9px 14px;text-align:center;">Bon</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Signatures electroniques</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
      <td style="padding:9px 14px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Time-tracking</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
      <td style="padding:9px 14px;text-align:center;">Non</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Synchronisation bancaire</td>
      <td style="padding:9px 14px;text-align:center;">Non</td>
      <td style="padding:9px 14px;text-align:center;color:#059669;font-weight:600;">Oui (200+ banques)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Declaration TVA</td>
      <td style="padding:9px 14px;text-align:center;">Non</td>
      <td style="padding:9px 14px;text-align:center;color:#059669;font-weight:600;">Oui (automatise)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Collaboration expert-comptable</td>
      <td style="padding:9px 14px;text-align:center;">Basique</td>
      <td style="padding:9px 14px;text-align:center;color:#059669;font-weight:600;">Avancee</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Gestion clients/projets</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">Oui (portefeuille)</td>
      <td style="padding:9px 14px;text-align:center;">Basique</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Application mobile</td>
      <td style="padding:9px 14px;text-align:center;">iOS + Android</td>
      <td style="padding:9px 14px;text-align:center;">iOS + Android</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 14px;font-weight:600;">Note utilisateurs</td>
      <td style="padding:9px 14px;text-align:center;color:#7c3aed;font-weight:600;">4,7/5 (App Store)</td>
      <td style="padding:9px 14px;text-align:center;">4,2/5 (Trustpilot)</td>
    </tr>
    <tr>
      <td style="padding:9px 14px;font-weight:600;">Ideal pour</td>
      <td style="padding:9px 14px;text-align:center;">Freelances creatifs, AE</td>
      <td style="padding:9px 14px;text-align:center;">SASU, TPE avec EC</td>
    </tr>
  </tbody>
</table>
</div>

<h2>Notre verdict : Freebe ou Pennylane ?</h2>
<p><strong>Choisissez Freebe si :</strong></p>
<ul>
<li>Vous etes auto-entrepreneur, micro-entrepreneur, ou freelance avec un statut simple</li>
<li>Votre priorite est la simplicite et la rapidite d'usage</li>
<li>Vous voulez des devis et factures visuellement soignes sans vous prendre la tete</li>
<li>Votre budget est serre</li>
</ul>
<p><strong>Choisissez Pennylane si :</strong></p>
<ul>
<li>Vous avez une SASU, EURL, ou vous y preparez</li>
<li>Vous voulez (ou avez) un expert-comptable et souhaitez centraliser la collaboration</li>
<li>Vous avez des besoins de comptabilite avancee (TVA, bilan, reporting)</li>
<li>Votre activite genere suffisamment de CA pour justifier l'investissement</li>
</ul>
<p>Les deux proposent des essais gratuits :</p>
<ul>
<li><a href="https://www.freebe.me/?ae=2192" rel="nofollow sponsored noopener">Essayer Freebe gratuitement</a></li>
<li><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener">Essayer Pennylane gratuitement 1 mois</a></li>
</ul>
<p>Consultez aussi notre <a href="/comparatif">comparatif global des 8 logiciels de facturation freelance</a> pour d'autres alternatives.</p>

<h2>FAQ Freebe vs Pennylane</h2>
<p><strong>Peut-on utiliser Freebe et Pennylane ensemble ?</strong> Certains freelances utilisent Freebe pour la facturation client (tres rapide) et Pennylane pour la comptabilite. Ca reste marginal et double le cout d'abonnement. Dans la plupart des cas, choisir l'un ou l'autre suffit.</p>
<p><strong>Freebe convient-il aux SASU ?</strong> Freebe peut etre utilise en SASU pour la facturation, mais il ne gere pas la comptabilite d'engagement obligatoire pour les SASU. Vous aurez besoin d'un EC et d'un outil comptable complementaire.</p>
<p><strong>Pennylane propose-t-il un time-tracking ?</strong> Pennylane ne propose pas de time-tracking integre. Des integrations tierces (Toggl, Harvest) sont possibles via Zapier, mais ce n'est pas natif.</p>
    `.trim(),
    metaDescription: 'Freebe ou Pennylane pour votre freelance en 2026 ? Comparatif complet tarifs, fonctionnalites, profils. On vous aide a faire le bon choix.',
  },
  {
    slug: 'logiciel-facturation-agence',
    title: 'Meilleur logiciel de facturation pour agence et TPE en 2026',
    excerpt: 'Quelle solution choisir pour facturer en agence (communication, web, conseil) ? Comparatif des outils adaptes aux structures de 2 a 20 personnes avec gestion de projets.',
    date: '2026-11-13',
    readTime: 9,
    category: 'Comparatifs',
    keywords: ['logiciel facturation agence', 'facturation TPE', 'logiciel gestion agence communication', 'facturation equipe'],
    image: '/blog/logiciel-facturation-agence.svg',
    content: `
<h2>Pourquoi les besoins d'une agence sont differents d'un freelance solo ?</h2>
<p>Une agence de communication, une ESN, une agence web ou un cabinet de conseil de 2 a 20 personnes a des besoins specifiques que les logiciels penses pour les freelances solo ne couvrent pas toujours : multi-utilisateurs, gestion de projets avec suivi du temps, facturation d'acomptes et de situations, relances clients, et collaboration avec un expert-comptable. Voici les solutions adaptees en 2026.</p>

<h2>Les criteres cles pour une agence</h2>
<ul>
<li><strong>Multi-utilisateurs</strong> : plusieurs collaborateurs doivent pouvoir acceder a l'outil avec des droits differents (commercial, dirigeant, DAF)</li>
<li><strong>Gestion de projets et suivi des temps</strong> : pour facturer au reel et piloter la rentabilite par client</li>
<li><strong>Facturation avancee</strong> : acomptes, situations, factures recurrentes, bons de commande</li>
<li><strong>Collaboration expert-comptable</strong> : export FEC, bilan, liasse fiscale</li>
<li><strong>Integrations</strong> : CRM, outils marketing, banque pro</li>
</ul>

<h2>Pennylane Business : la reference comptable pour agences</h2>
<p>Pennylane Business (79 EUR/mois, jusqu'a 5 utilisateurs) est devenu la reference pour les agences qui veulent une comptabilite rigoureuse. Ses atouts pour les agences :</p>
<ul>
<li>Acces multi-utilisateurs avec roles differencies</li>
<li>Collaboration EC native (votre expert-comptable valide les ecritures en direct)</li>
<li>TVA automatique, rapprochement bancaire, bilan</li>
<li>Tableau de bord financier complet (P&L, tresorerie, creances)</li>
</ul>
<p>Limite : pas de gestion de projets ni de time-tracking natif. Pour ca, il faut associer Pennylane a un outil comme Harvest, Toggl Track, ou Monday.com.</p>

<h2>Axonaut : le tout-en-un pour agences sans DAF</h2>
<p>Axonaut (a partir de 109 EUR/mois pour 2 utilisateurs) est l'alternative tout-en-un : CRM, devis, facturation, gestion de projets avec time-tracking, et comptabilite de base. L'atout majeur : tout est lie. Vous loggez du temps sur un projet, Axonaut le transforme en facture automatiquement.</p>
<p>Idee pour une agence de 3 a 10 personnes qui veut eviter de multiplier les outils SaaS et ne dispose pas d'une DAF ou d'un comptable interne.</p>

<h2>Sellsy : la solution premium pour agences ambitieuses</h2>
<p>Sellsy est le CRM-facturation-comptabilite haut de gamme francais. A partir de 99 EUR/mois pour 2 utilisateurs, il propose un CRM avance, une gestion de projets complete, et une facturation flexible (acomptes, situations, abonnements). Son interface est plus moderne qu'Axonaut, et son CRM est plus puissant. La contrepartie : c'est le plus cher de notre selection.</p>
<p>Ideal pour les agences en croissance (10 a 50 personnes) qui ont un DAF ou un pole compta interne.</p>

<h2>Tiime : l'option collaborative avec l'expert-comptable</h2>
<p>Tiime est une solution interessante pour les agences qui travaillent etroitement avec leur expert-comptable. Tiime One (25 EUR/mois) couvre la facturation et la comptabilite basique. Tiime propose aussi Tiime AE pour les micro-entrepreneurs, et une version Tiime Comptable pour les EC partenaires. L'ecosysteme est pense pour la collaboration EC.</p>

<h2>Tableau comparatif logiciels facturation pour agences 2026</h2>
<div style="overflow-x:auto;margin:1.5rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;font-weight:700;">Critere</th>
      <th style="padding:10px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#059669;">Pennylane Business</th>
      <th style="padding:10px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#d97706;">Axonaut</th>
      <th style="padding:10px 12px;text-align:center;border-bottom:2px solid #e2e8f0;font-weight:700;color:#7c3aed;">Sellsy</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Tarif de base</td>
      <td style="padding:9px 12px;text-align:center;">79 EUR/mois<br><small style="color:#6b7280;">5 users</small></td>
      <td style="padding:9px 12px;text-align:center;">109 EUR/mois<br><small style="color:#6b7280;">2 users</small></td>
      <td style="padding:9px 12px;text-align:center;">99 EUR/mois<br><small style="color:#6b7280;">2 users</small></td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Multi-utilisateurs</td>
      <td style="padding:9px 12px;text-align:center;color:#059669;font-weight:600;">Oui (roles)</td>
      <td style="padding:9px 12px;text-align:center;color:#d97706;font-weight:600;">Oui (roles)</td>
      <td style="padding:9px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (avance)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Time-tracking</td>
      <td style="padding:9px 12px;text-align:center;">Non natif</td>
      <td style="padding:9px 12px;text-align:center;color:#d97706;font-weight:600;">Oui (natif)</td>
      <td style="padding:9px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (natif)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Gestion de projets</td>
      <td style="padding:9px 12px;text-align:center;">Non natif</td>
      <td style="padding:9px 12px;text-align:center;color:#d97706;font-weight:600;">Oui</td>
      <td style="padding:9px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (avance)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">CRM integre</td>
      <td style="padding:9px 12px;text-align:center;">Basique</td>
      <td style="padding:9px 12px;text-align:center;color:#d97706;font-weight:600;">Oui</td>
      <td style="padding:9px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (puissant)</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Collaboration EC</td>
      <td style="padding:9px 12px;text-align:center;color:#059669;font-weight:600;">Avancee (natif)</td>
      <td style="padding:9px 12px;text-align:center;">Basique</td>
      <td style="padding:9px 12px;text-align:center;">Bonne</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Declaration TVA</td>
      <td style="padding:9px 12px;text-align:center;color:#059669;font-weight:600;">Automatisee</td>
      <td style="padding:9px 12px;text-align:center;">Oui</td>
      <td style="padding:9px 12px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Facturation acomptes/situations</td>
      <td style="padding:9px 12px;text-align:center;">Oui</td>
      <td style="padding:9px 12px;text-align:center;color:#d97706;font-weight:600;">Oui (avance)</td>
      <td style="padding:9px 12px;text-align:center;color:#7c3aed;font-weight:600;">Oui (avance)</td>
    </tr>
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:9px 12px;font-weight:600;">Synchro bancaire</td>
      <td style="padding:9px 12px;text-align:center;color:#059669;font-weight:600;">Oui (200+ banques)</td>
      <td style="padding:9px 12px;text-align:center;">Oui</td>
      <td style="padding:9px 12px;text-align:center;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:9px 12px;font-weight:600;">Ideal pour</td>
      <td style="padding:9px 12px;text-align:center;">Agences avec EC<br>Comptabilite rigoureuse</td>
      <td style="padding:9px 12px;text-align:center;">Agences 3-10 pers.<br>Tout-en-un</td>
      <td style="padding:9px 12px;text-align:center;">Agences > 10 pers.<br>CRM avance</td>
    </tr>
  </tbody>
</table>
</div>

<h3>Synthese selon votre budget</h3>
<p><strong>Budget &lt; 50 EUR/mois (1-2 users) :</strong> Pennylane Essentiel ou Tiime One. Pas de gestion projets native.</p>
<p><strong>Budget 80-120 EUR/mois (2-5 users) :</strong> Pennylane Business pour la comptabilite, ou Axonaut pour le tout-en-un.</p>
<p><strong>Budget &gt; 150 EUR/mois, equipe &gt; 5 :</strong> Sellsy ou Axonaut multi-users.</p>
<p><strong>Priorite absolue : collaboration EC</strong> : Pennylane.</p>
<p><strong>Priorite absolue : tout-en-un sans abonnements multiples</strong> : Axonaut.</p>

<h2>Notre recommandation par profil d'agence</h2>
<ul>
<li><strong>Agence de communication 2-5 personnes</strong> : Axonaut (tout-en-un, suivi des temps, facturation projet)</li>
<li><strong>Cabinet de conseil / ESN avec EC partenaire</strong> : Pennylane Business + outil de projets separe</li>
<li><strong>Agence en croissance rapide > 10 personnes</strong> : Sellsy ou Axonaut multi-users</li>
<li><strong>Freelance qui devient agence (1 a 2 personnes)</strong> : commencer par Pennylane Essentiel, upgrader selon les besoins</li>
</ul>

<p>Liens utiles :</p>
<ul>
<li><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener">Essayer Pennylane gratuitement</a></li>
<li><a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow noopener">Essayer Axonaut gratuitement 15 jours</a></li>
</ul>
<p>Pour les freelances solo, consultez notre <a href="/comparatif">comparatif des 8 logiciels de facturation freelance</a> ou notre guide <a href="/blog/meilleur-logiciel-facturation-freelance">meilleur logiciel de facturation freelance 2026</a>.</p>

<h2>FAQ facturation agence</h2>
<p><strong>Peut-on facturer des acomptes avec Pennylane ?</strong> Oui, Pennylane permet la creation de factures d'acompte depuis la version Essentiel. La gestion des situations (facturation par avancement) est disponible dans les plans superieurs.</p>
<p><strong>Axonaut supporte-t-il la facturation electronique B2B obligatoire ?</strong> Axonaut est en cours de mise en conformite avec les nouvelles obligations de facturation electronique. Consultez leur site pour les details a jour ou notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a>.</p>
<p><strong>Quel logiciel pour une agence avec des clients etrangers ?</strong> Pennylane et Sellsy gerent bien la facturation multi-devises et les specificites TVA intracommunautaire et export hors-UE. Axonaut est principalement oriente marche francais.</p>
    `.trim(),
    metaDescription: 'Meilleur logiciel de facturation pour agence et TPE en 2026. Pennylane, Axonaut, Sellsy : comparatif complet pour equipes de 2 a 20 personnes.',
  },
  {
    slug: 'facturation-electronique-auto-entrepreneur-2027',
    title: 'Facturation electronique auto-entrepreneur 2027 : ce qui change vraiment au 1er septembre',
    excerpt: 'Au 1er septembre 2027, les auto-entrepreneurs doivent emettre leurs factures via une plateforme agreee. Ce guide explique ce que ca change concretement, les penalites en cas de manquement, et comment choisir son outil avant la date limite.',
    date: '2026-11-16',
    readTime: 10,
    category: 'Guides',
    keywords: ['facturation electronique auto entrepreneur', 'facturation electronique 2027', 'obligation facturation electronique micro entrepreneur', 'PDP auto entrepreneur', 'e-facturation 2027'],
    image: '/blog/facturation-electronique-auto-entrepreneur-2027.svg',
    metaTitle: 'Facturation electronique auto-entrepreneur 2027 : obligations et calendrier',
    metaDescription: 'Ce qui change au 1er septembre 2027 pour les auto-entrepreneurs : obligation d\'emission, plateformes agreees, e-reporting, penalites. Guide clair et pratique.',
    content: `
<h2>Recapitulatif : deux dates a connaitre absolument</h2>
<p>La reforme de la facturation electronique touche les auto-entrepreneurs en deux temps. <strong>Depuis le 1er septembre 2026</strong>, toute entreprise francaise assujettie a la TVA doit pouvoir recevoir des factures electroniques via une plateforme agreee. C'est deja en vigueur. <strong>A partir du 1er septembre 2027</strong>, les micro-entrepreneurs devront aussi emettre leurs factures en format electronique structure et transmettre des donnees d'e-reporting a l'administration fiscale. Envoyer un PDF par email ne suffira plus pour les clients professionnels etablis en France.</p>
<p>Si vous etes auto-entrepreneur sous la franchise de TVA (moins de 37 500 EUR de CA pour les services en 2026), vous devez pouvoir recevoir des factures electroniques depuis le 1er septembre 2026 et en emettre a partir du 1er septembre 2027 (Portail Auto-Entrepreneur, page du 23/04/2026). Les operations B2C et internationales relevent de l'e-reporting.</p>

<h2>E-invoicing ou e-reporting : quelle difference ?</h2>
<p>Ces deux notions se confondent souvent. Voici la distinction precise :</p>
<ul>
<li><strong>E-invoicing :</strong> emission et reception de factures electroniques dans un format structure (Factur-X, UBL, CII). Obligatoire uniquement pour les operations B2B entre entreprises francaises assujetties a la TVA. Si vous facturez des entreprises en France, c'est ce qui vous concerne au 1er septembre 2027.</li>
<li><strong>E-reporting :</strong> transmission de donnees de transaction a la DGFiP via votre plateforme agreee. Concerne les ventes aux particuliers (B2C), les operations avec des clients etrangers et certains secteurs exoneres. Meme si vous facturez uniquement des particuliers ou des clients a l'etranger, l'e-reporting vous concerne.</li>
</ul>
<p>En pratique, un auto-entrepreneur qui fait du B2B en France devra gerer les deux. Un auto-entrepreneur qui ne facture que des particuliers devra uniquement envoyer des donnees d'e-reporting via sa plateforme.</p>

<h2>Ce qui change concretement sur vos factures</h2>
<p>Independamment de la plateforme, plusieurs mentions font leur entree obligatoire sur les factures B2B a partir du 1er septembre 2027 :</p>
<ul>
<li><strong>Numero SIREN du client</strong> (et non plus seulement le votre)</li>
<li><strong>Adresse de livraison</strong> si elle differe de l'adresse de facturation</li>
<li><strong>Nature de l'operation</strong> : vente de bien, prestation de service, ou livraison a soi-meme</li>
<li><strong>Option TVA sur les debits</strong> si applicable (regime reel)</li>
</ul>
<p>La reference legale de la mention franchise en base de TVA change au 1er janvier 2027 (impots.gouv.fr, page modifiee le 14/10/2026) : la formulation "TVA non applicable - article 293 B du CGI" devient "TVA non applicable - article L. 223-3 du CIBS", et l'ancienne reference reste acceptee jusqu'au 30 juin 2028 d'apres le Portail Auto-Entrepreneur (03/12/2026).</p>

<h2>Les penalites en cas de manquement</h2>
<p>La loi de finances 2026 a fixe les sanctions applicables :</p>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#fef3c7;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #fde68a;">Manquement</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #fde68a;">Amende</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #fde68a;">Plafond annuel</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;">Facture non emise electroniquement</td>
<td style="padding:10px 12px;"><strong>50 EUR par facture</strong></td>
<td style="padding:10px 12px;">15 000 EUR</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;">Transmission e-reporting omise</td>
<td style="padding:10px 12px;"><strong>500 EUR par omission</strong></td>
<td style="padding:10px 12px;">15 000 EUR</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;">Absence de plateforme agreee pour la reception</td>
<td style="padding:10px 12px;"><strong>500 EUR apres mise en demeure</strong>, puis 1 000 EUR tous les 3 mois</td>
<td style="padding:10px 12px;">Non plafonne</td>
</tr>
</tbody>
</table>
</div>
<p>Bonne nouvelle : la premiere infraction n'est pas sanctionnee si elle est corrigee spontanement ou dans les 30 jours d'une demande de l'administration, sous reserve qu'aucune autre infraction n'ait eu lieu dans l'annee precedente ou les trois dernieres annees.</p>

<h2>Dois-je choisir une plateforme agreee ou un logiciel compatible ?</h2>
<p>Deux types d'outils existent :</p>
<ul>
<li><strong>Plateforme de Dematérialisation Partenaire (PDP, ex-PDP) :</strong> immatriculee par l'Etat, elle emet, transmet, recoit les factures et remonte les donnees a la DGFiP directement. C'est l'option la plus sure.</li>
<li><strong>Solution compatible (SC, ex-OD) :</strong> un logiciel qui s'appuie sur une PDP pour les echanges avec l'administration. Vous passez par votre logiciel habituel, qui fait le lien. C'est ce que proposent la plupart des solutions du marche.</li>
</ul>
<p>Concrètement, si votre logiciel de facturation affiche une conformite e-facturation 2027, il s'appuie sur une PDP pour vous. Vous n'avez pas a en choisir une directement.</p>

<h2>Que faire maintenant, avant septembre 2027 ?</h2>
<ul>
<li><strong>Verifier que votre logiciel est ou sera conforme :</strong> Pennylane est deja certifie PDP. Indy, Tiime, Freebe et Axonaut ont des roadmaps de mise en conformite. Contactez votre editeur si ce point n'est pas clair.</li>
<li><strong>Lister vos clients professionnels en France :</strong> c'est pour eux que l'e-invoicing sera obligatoire. Collectez leurs numeros SIREN maintenant.</li>
<li><strong>Mettre a jour la mention TVA :</strong> si vous emettez des factures avec "art. 293 B du CGI", cette mention reste valable jusqu'au 31 decembre 2026 ; a partir du 1er janvier 2027, elle devient "article L. 223-3 du CIBS" (impots.gouv.fr).</li>
<li><strong>Ne pas attendre le dernier moment :</strong> la migration vers un outil conforme prend du temps (import des donnees, apprentissage, verification des modeles de facture).</li>
<li><strong>Suivre le calendrier de TVA de 2027 :</strong> le regime simplifie de TVA est supprime au 1er janvier 2027 et la derniere CA12 est a deposer avant le 4 mai 2027, voir <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin du regime simplifie de TVA</a>.</li>
</ul>

<h2>Quel logiciel choisir pour etre pret en 2027 ?</h2>
<p>Voici les solutions que nous recommandons selon votre profil :</p>
<ul>
<li><strong>Micro-entrepreneur debutant :</strong> <a href="https://www.indy.fr/?ae=2183">Indy</a> (7 EUR/mois, prise en main en moins de 10 minutes, 30 jours gratuits)</li>
<li><strong>Freelance avec plusieurs clients pros :</strong> <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> (9 EUR/mois, suivi de temps integre, deja conforme)</li>
<li><strong>Auto-entrepreneur avec comptable :</strong> <a href="https://c3po.link/QsBurabSNE">Tiime</a> (gratuit, interface pensee pour le duo dirigeant/comptable)</li>
<li><strong>Besoin de tout centraliser (compta, CRM, factures) :</strong> <a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a> (CRM + facturation + gestion, 300 EUR de commission par client parraine)</li>
</ul>
<p>Consultez notre <a href="/comparatif">comparatif complet des 8 logiciels de facturation</a> pour comparer les prix et fonctionnalites en detail, ou notre <a href="/blog/facturation-electronique-2026-guide">guide facturation electronique 2026</a> pour le contexte de la reforme.</p>

<h2>FAQ facturation electronique auto-entrepreneur 2027</h2>
<p><strong>Je suis en franchise de TVA : suis-je concerne ?</strong> Oui, partiellement. Vous n'avez pas d'e-invoicing B2B obligatoire puisque vous ne facturez pas de TVA. En revanche, si vous avez des clients professionnels en France, l'e-reporting des transactions s'applique. Et la reception de factures electroniques est deja obligatoire depuis le 1er septembre 2026.</p>
<p><strong>Mon client peut-il encore accepter un PDF par email apres septembre 2027 ?</strong> Non, pour les clients professionnels etablis en France. La facture devra passer par une plateforme agreee dans un format structure. Le PDF par email restera accepte uniquement pour les particuliers et les clients etrangers.</p>
<p><strong>Est-ce que je peux continuer a utiliser mon logiciel actuel ?</strong> Si votre editeur confirme une mise en conformite avant septembre 2027, oui. Si ce n'est pas le cas, anticipez la migration maintenant pour eviter une transition en urgence.</p>
<p><strong>La plateforme publique de l'Etat (Chorus Pro) est-elle disponible pour les auto-entrepreneurs ?</strong> Le portail public (PPF) ne gere pas les factures privees entre entreprises. Il est reserve aux factures emises ou recues par des entites publiques. Pour le B2B prive, vous passez obligatoirement par une PDP ou une solution compatible.</p>
    `.trim(),
  },
  {
    slug: 'plateforme-agreee-facturation-electronique',
    title: 'Plateforme agreee facturation electronique : comment choisir la bonne en 2026-2027',
    excerpt: 'PDP, solution compatible, Pennylane, Indy, Tiime : comment choisir la plateforme de facturation electronique adaptee a votre statut avant septembre 2027. Comparatif des solutions et criteres de selection.',
    date: '2026-11-16',
    readTime: 9,
    category: 'Guides',
    keywords: ['plateforme agreee facturation electronique', 'PDP facturation electronique', 'logiciel facturation electronique', 'solution compatible facturation', 'e-facturation 2027 logiciel'],
    image: '/blog/plateforme-agreee-facturation-electronique.svg',
    metaTitle: 'Plateforme agreee facturation electronique : comparatif et guide de choix 2026',
    metaDescription: 'Comment choisir votre plateforme de facturation electronique (PDP ou solution compatible) avant septembre 2027. Comparatif des logiciels compatibles pour freelances et TPE.',
    content: `
<h2>PDP, OD, SC : les sigles demystifies en 30 secondes</h2>
<p>La reforme de la facturation electronique a genere un vocabulaire technique qui desarconné beaucoup d'independants. Voici ce que chaque terme veut dire concretement :</p>
<ul>
<li><strong>PDP (Plateforme de Dematérialisation Partenaire) :</strong> plateforme privee immatriculee par l'Etat francais. Elle emet, transmet et recoit les factures en format structure, et remonte les donnees a la DGFiP. C'est le niveau d'habilitation le plus eleve. Pennylane, par exemple, est certifie PDP.</li>
<li><strong>OD (Operateur de Dematérialisation) :</strong> ancien terme, remplace par "Solution compatible" (SC). Il designe un logiciel qui s'appuie sur une PDP pour les echanges avec l'administration. Votre outil ne traite pas directement avec la DGFiP : il passe par une PDP.</li>
<li><strong>SC (Solution compatible) :</strong> nouveau terme pour OD. La plupart des logiciels du marche (Indy, Freebe, Tiime...) fonctionnent en SC : ils integrent une PDP partenaire pour assurer la conformite.</li>
<li><strong>PPF (Portail Public de Facturation) :</strong> plateforme de l'Etat, Chorus Pro. Reserve aux factures avec les entites publiques. Ne sert pas pour le B2B prive entre entreprises.</li>
</ul>

<h2>Dois-je choisir une PDP directement ou passer par une SC ?</h2>
<p>Pour la grande majorite des auto-entrepreneurs et freelances, la reponse est : <strong>vous n'avez pas besoin de choisir une PDP vous-meme</strong>. Votre logiciel de facturation s'en charge. Si Indy annonce qu'il est conforme e-facturation 2027, c'est qu'il a une PDP partenaire qui gere les echanges avec la DGFiP en arriere-plan. Vous utilisez votre interface habituelle et la conformite est assuree.</p>
<p>Choisir une PDP directement n'a de sens que si vous avez des volumes importants de factures, des besoins d'integration ERP specifiques, ou si vous evaluez des solutions pour une PME avec un DSI.</p>

<h2>Comparatif des logiciels compatibles e-facturation 2027</h2>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Type</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Statut 2027</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Prix d'entree</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Profil ideal</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></strong></td>
<td style="padding:10px 12px;">PDP certifiee</td>
<td style="padding:10px 12px;color:#16a34a;"><strong>Conforme</strong></td>
<td style="padding:10px 12px;">26 EUR/mois</td>
<td style="padding:10px 12px;">PME avec expert-comptable</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://www.indy.fr/?ae=2183">Indy</a></strong></td>
<td style="padding:10px 12px;">SC (en cours)</td>
<td style="padding:10px 12px;color:#d97706;"><strong>Roadmap 2027</strong></td>
<td style="padding:10px 12px;">7 EUR/mois</td>
<td style="padding:10px 12px;">Micro-entrepreneur, AE</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://c3po.link/QsBurabSNE">Tiime</a></strong></td>
<td style="padding:10px 12px;">SC (en cours)</td>
<td style="padding:10px 12px;color:#d97706;"><strong>Roadmap 2027</strong></td>
<td style="padding:10px 12px;">Gratuit</td>
<td style="padding:10px 12px;">Duo dirigeant/comptable</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a></strong></td>
<td style="padding:10px 12px;">SC</td>
<td style="padding:10px 12px;color:#d97706;"><strong>En cours</strong></td>
<td style="padding:10px 12px;">9 EUR/mois</td>
<td style="padding:10px 12px;">Freelance SASU/EURL</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a></strong></td>
<td style="padding:10px 12px;">SC (en cours)</td>
<td style="padding:10px 12px;color:#d97706;"><strong>Roadmap 2027</strong></td>
<td style="padding:10px 12px;">34,90 EUR/mois</td>
<td style="padding:10px 12px;">PME avec CRM integre</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong><a href="https://go.sellsy.com/landing/indirect-sellsy-partner-program?kfl_ln=gb-conseil">Sellsy</a></strong></td>
<td style="padding:10px 12px;">SC/PDP (en cours)</td>
<td style="padding:10px 12px;color:#d97706;"><strong>Roadmap 2027</strong></td>
<td style="padding:10px 12px;">29 EUR/mois</td>
<td style="padding:10px 12px;">PME vente + facturation</td>
</tr>
</tbody>
</table>
</div>
<p><em>Statuts indicatifs au 16/11/2026. Verifiez la roadmap de votre editeur avant de vous engager.</em></p>

<h2>5 criteres pour choisir votre solution</h2>
<ul>
<li><strong>Confirmation ecrite de la conformite 2027 :</strong> votre editeur doit pouvoir vous indiquer sa date de mise en conformite et son partenaire PDP. Evitez les editeurs qui restent vagues sur ce point.</li>
<li><strong>E-reporting inclus :</strong> la conformite ne se limite pas a l'emission de factures electroniques. Verifiez que votre outil gere aussi l'e-reporting (transmission des donnees B2C et internationales a la DGFiP).</li>
<li><strong>Import des donnees existantes :</strong> migration depuis un autre outil, import des factures historiques. Facilitez-vous le changement en choisissant une solution avec un bon support a la migration.</li>
<li><strong>Acces de votre expert-comptable :</strong> si vous travaillez avec un comptable, verifiez qu'il peut acceder a votre espace ou exporter facilement les donnees.</li>
<li><strong>Prix total de possession :</strong> certaines solutions sont moins chere a l'entree mais facturent le stockage des factures archivees ou les exports. Verifiez les conditions de conservation sur 10 ans.</li>
</ul>

<h2>Ce que Pennylane propose comme PDP certifiee</h2>
<p>Pennylane est a ce jour l'un des rares editeurs de logiciels de facturation pour TPE/PME a avoir obtenu la certification PDP. Cela signifie que les factures emises et recues via Pennylane transitent directement entre les parties et la DGFiP, sans intermediaire. C'est la garantie de conformite la plus solide du marche pour une PME francaise en 2026-2027.</p>
<p>Contrepartie : Pennylane n'est pas l'outil le moins cher. Les plans demarrent a 26 EUR/mois pour la facturation seule, et montent a 69-99 EUR/mois si vous integrez la comptabilite. Pour un freelance en micro-entreprise avec peu de factures B2B, Indy ou Tiime a 7 EUR/mois restent plus adaptes, en attendant leur propre mise en conformite.</p>

<h2>FAQ plateformes agreees facturation electronique</h2>
<p><strong>Est-ce que je dois m'inscrire sur une liste officielle en tant qu'emetteur ?</strong> Non, en tant qu'auto-entrepreneur emetteur, vous n'avez pas de demarche d'inscription personnelle aupres de la DGFiP. C'est votre logiciel (via sa PDP) qui s'occupe de vous identifier dans l'annuaire national. Vous avez en revanche l'obligation d'etre "accessible" pour recevoir des factures, ce qui signifie que votre SIREN doit etre associe a une plateforme capable de les recevoir.</p>
<p><strong>Puis-je changer de logiciel apres septembre 2027 ?</strong> Oui, mais une migration en cours d'exercice fiscal est delicate. Anticipez le changement avant septembre 2027 pour eviter de gerer une transition et une mise en conformite simultanement.</p>
<p><strong>Est-ce que Chorus Pro est suffisant pour les auto-entrepreneurs ?</strong> Non. Chorus Pro est reserve aux factures emises ou recues par des entites publiques (Etat, collectivites, hopitaux). Pour vos clients prives, vous avez besoin d'une PDP ou d'une solution compatible.</p>
    `.trim(),
  },
  {
    slug: 'mentions-obligatoires-facture-auto-entrepreneur',
    title: 'Mentions obligatoires facture auto-entrepreneur 2026 : checklist complete',
    excerpt: 'Toutes les mentions legales obligatoires sur une facture d\'auto-entrepreneur en 2026, avec les nouveautes TVA et les penalites en cas d\'oubli. Checklist pratique et exemples.',
    date: '2026-11-16',
    readTime: 8,
    category: 'Guides',
    keywords: ['mentions obligatoires facture auto entrepreneur', 'mentions obligatoires facture micro entrepreneur', 'facture auto entrepreneur 2026', 'mentions legales facture', 'erreur facture auto entrepreneur'],
    image: '/blog/mentions-obligatoires-facture-auto-entrepreneur.svg',
    metaTitle: 'Mentions obligatoires facture auto-entrepreneur 2026 : la checklist complete',
    metaDescription: 'Toutes les mentions obligatoires sur une facture auto-entrepreneur : SIRET, TVA, penalites de retard, nouveautes 2026. Checklist avec exemples et modele.',
    content: `
<h2>Les 12 mentions obligatoires sur une facture auto-entrepreneur (B2B)</h2>
<p>Une facture emise par un auto-entrepreneur a un client professionnel doit comporter les mentions suivantes. L'oubli d'une mention expose a une amende de 15 EUR par mention manquante, sans plafond specifique par facture.</p>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Mention</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Exemple</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Obligatoire B2C</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Numero de facture</strong> (chronologique, sans rupture)</td>
<td style="padding:10px 12px;">FAC-2026-047</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Date d'emission</strong></td>
<td style="padding:10px 12px;">16 novembre 2026</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Nom, prenom et adresse</strong> de l'auto-entrepreneur</td>
<td style="padding:10px 12px;">Jean Dupont EI, 12 rue de la Paix, 75001 Paris</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Numero SIRET</strong></td>
<td style="padding:10px 12px;">SIRET : 123 456 789 00012</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Mention "EI"</strong> (entreprise individuelle)</td>
<td style="padding:10px 12px;">Jean Dupont EI</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Raison sociale et adresse du client</strong></td>
<td style="padding:10px 12px;">SARL Exemple, 5 avenue de la Republique, 69001 Lyon</td>
<td style="padding:10px 12px;">Facultatif</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Designation de la prestation</strong></td>
<td style="padding:10px 12px;">Redaction de 3 articles SEO (1500 mots chacun)</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Quantite et prix unitaire HT</strong></td>
<td style="padding:10px 12px;">3 x 150,00 EUR HT</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Mention TVA</strong> (franchise ou taux)</td>
<td style="padding:10px 12px;">TVA non applicable - article 293 B du CGI (article L. 223-3 du CIBS a partir du 1er janvier 2027)</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Montant total HT et TTC</strong></td>
<td style="padding:10px 12px;">Total HT : 450,00 EUR / Total TTC : 450,00 EUR</td>
<td style="padding:10px 12px;">Oui</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Date ou delai de paiement</strong></td>
<td style="padding:10px 12px;">A regler avant le 16 decembre 2026</td>
<td style="padding:10px 12px;">B2B uniquement</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Taux de penalites de retard + indemnite de 40 EUR</strong></td>
<td style="padding:10px 12px;">Penalites de retard : 3 fois le taux d'interet legal. Indemnite forfaitaire pour frais de recouvrement : 40 EUR.</td>
<td style="padding:10px 12px;">B2B uniquement</td>
</tr>
</tbody>
</table>
</div>

<h2>La mention TVA en 2026 : quelle formulation utiliser ?</h2>
<p>C'est la mention qui genere le plus d'erreurs. Si vous etes auto-entrepreneur sous la franchise de TVA (CA inferieur a 37 500 EUR pour les services ou 85 000 EUR pour les ventes en 2026), vous ne facturez pas de TVA. Vous devez le preciser sur chaque facture.</p>
<p><strong>Formulation jusqu'au 31 decembre 2026 :</strong> "TVA non applicable - art. 293 B du CGI"</p>
<p><strong>Nouvelle formulation a partir du 1er janvier 2027 :</strong> "TVA non applicable - article L. 223-3 du CIBS" (impots.gouv.fr, page modifiee le 14/10/2026)</p>
<p>L'ancienne reference reste acceptee jusqu'au 30 juin 2028 d'apres le Portail Auto-Entrepreneur (03/12/2026) : si vous mettez a jour votre modele de facture maintenant, adoptez directement la nouvelle reference pour eviter de le refaire.</p>
<p>Si vous avez depasse le seuil de franchise et etes desormais assujetti a la TVA, la mention change : vous indiquez le montant HT, le taux de TVA applicable (20% en general pour les services), le montant de TVA et le montant TTC. Votre numero de TVA intracommunautaire doit aussi apparaitre.</p>

<h2>Mentions specifiques pour les factures B2B (client professionnel)</h2>
<p>Quand votre client est une entreprise, trois mentions supplementaires sont obligatoires :</p>
<ul>
<li><strong>Date ou delai de paiement :</strong> la loi LME impose un delai maximum de 60 jours date de facture (ou 45 jours fin de mois). Indiquez la date limite explicitement.</li>
<li><strong>Taux de penalites de retard :</strong> le taux legal minimum est de 3 fois le taux d'interet legal. Vous pouvez indiquer un taux superieur dans vos conditions generales, mais jamais inferieur.</li>
<li><strong>Indemnite forfaitaire de 40 EUR :</strong> due de plein droit en cas de retard de paiement, sans qu'il soit necessaire de la reclamer. Elle doit figurer sur la facture.</li>
</ul>
<p>A partir du <strong>1er septembre 2027</strong>, les factures B2B devront aussi inclure le numero SIREN de votre client, l'adresse de livraison si elle differe de la facturation, et la nature de l'operation (bien, service ou livraison a soi-meme).</p>

<h2>Mentions specifiques par secteur d'activite</h2>
<ul>
<li><strong>Artisan :</strong> mention de l'assurance professionnelle obligatoire (nom de l'assureur, coordonnees, zone geographique couverte)</li>
<li><strong>Professionnel du batiment :</strong> mention de la garantie decennale si applicable</li>
<li><strong>Professions reglementees (avocat, medecin, architecte...) :</strong> numero d'inscription a l'ordre professionnel</li>
<li><strong>E-commerce :</strong> droit de retractation de 14 jours si vente a des particuliers</li>
</ul>

<h2>Checklist avant d'envoyer une facture</h2>
<ul>
<li>Numero chronologique correct (aucune rupture depuis la derniere facture)</li>
<li>Date d'emission presente</li>
<li>Vos coordonnees completes avec SIRET et mention EI</li>
<li>Coordonnees du client (B2B : obligatoire)</li>
<li>Description precise de la prestation</li>
<li>Prix unitaire HT et quantite</li>
<li>Mention TVA a jour (franchise ou taux)</li>
<li>Total HT et TTC</li>
<li>Conditions de paiement avec date limite (B2B)</li>
<li>Penalites de retard et indemnite de 40 EUR (B2B)</li>
<li>Mention assurance pro si artisan</li>
</ul>

<h2>Quel logiciel genere automatiquement toutes ces mentions ?</h2>
<p>Un bon logiciel de facturation genere toutes ces mentions sans que vous ayez a y penser. Il vous alerte si une information est manquante avant l'envoi et met a jour automatiquement les references legales (comme le changement de l'article TVA en septembre 2026).</p>
<ul>
<li><strong>Pour les micro-entrepreneurs :</strong> <a href="https://www.indy.fr/?ae=2183">Indy</a> (7 EUR/mois) et <a href="https://c3po.link/QsBurabSNE">Tiime</a> (gratuit) sont les plus simples a prendre en main</li>
<li><strong>Pour les freelances en societe (SASU, EURL) :</strong> <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> (9 EUR/mois) ou <a href="https://axonaut.com/?a=B7B10H14AC">Axonaut</a></li>
<li><strong>Pour les PME avec expert-comptable :</strong> <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a></li>
</ul>
<p>Consultez notre <a href="/comparatif">comparatif complet</a> pour voir les prix et fonctionnalites cote a cote, ou notre guide <a href="/blog/facturation-electronique-auto-entrepreneur-2027">facturation electronique auto-entrepreneur 2027</a> pour les prochaines obligations.</p>

<h2>FAQ mentions obligatoires facture auto-entrepreneur</h2>
<p><strong>Dois-je indiquer mon numero de TVA si je suis en franchise ?</strong> Non. En franchise de TVA, vous n'avez pas de numero de TVA intracommunautaire. Vous indiquez uniquement votre SIRET et la mention de franchise. Si votre client vous reclame un numero de TVA, expliquez-lui que vous etes en franchise.</p>
<p><strong>Puis-je facturer en anglais ou dans une autre langue ?</strong> En France, les factures doivent etre redigees en francais. Si votre client est etranger, vous pouvez joindre une traduction, mais la version en francais fait foi en cas de litige.</p>
<p><strong>Quelle est la difference entre facture et note d'honoraires ?</strong> En France, le terme "note d'honoraires" est utilise par les professions liberales reglementees (medecins, avocats, notaires). Pour la majorite des auto-entrepreneurs, le terme "facture" est generique et correct. Les deux documents ont les memes obligations de contenu.</p>
<p><strong>Combien de temps dois-je conserver mes factures ?</strong> 10 ans a compter de la date de cloture de l'exercice comptable. Depuis 2016, l'archivage doit garantir l'integrite, l'authenticite et la lisibilite de la facture pendant toute la duree de conservation.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-consultant',
    title: 'Meilleur logiciel de facturation pour consultant en 2026 : comparatif et guide complet',
    excerpt: 'Consultant independant ou en portage ? Decouvrez quel logiciel de facturation correspond a votre activite : gestion des devis, suivi des missions, TVA sur debit, et conformite e-facturation 2027.',
    date: '2026-11-17',
    readTime: 12,
    category: 'Guides metier',
    keywords: ['logiciel facturation consultant', 'facturation consultant independant', 'logiciel devis consultant', 'facturation portage salarial', 'facturation mission consulting', 'outil facturation consultant 2026'],
    image: '/blog/logiciel-facturation-consultant.svg',
    metaDescription: 'Quel logiciel de facturation choisir quand on est consultant independant ? Comparatif 2026 : Pennylane, Indy, Tiime, Axonaut. Devis, missions, TVA, e-facturation.',
    content: `
<h2>Consultant independant : pourquoi votre logiciel de facturation est un outil strategique</h2>
<div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Notre selection 2026 pour consultants</p>
  <p style="margin:0.5rem 0 0;color:#92400e;">Pennylane pour les consultants avec expert-comptable, Indy pour les micro-entrepreneurs solo, Axonaut pour ceux qui gerent plusieurs missions en parallele. Comparatif complet ci-dessous.</p>
</div>
<p>En tant que consultant, votre logiciel de facturation n'est pas juste un outil pour editer des PDF. C'est le pivot de votre gestion : suivi des missions, jalons de paiement, acomptes, relances clients, preparation comptable. Un mauvais outil vous fait perdre du temps et de l'argent.</p>
<p>Specificites du consultant independant face aux autres freelances :</p>
<ul>
  <li><strong>Facturation a l'acompte puis solde</strong> : beaucoup de missions consulting se facturent en 30/70 ou 50/50</li>
  <li><strong>TVA sur les debits</strong> : la plupart des consultants sont assujettis a la TVA et optent pour la TVA sur les debits</li>
  <li><strong>Devis detailles</strong> : les clients grands comptes exigent des devis avec postes detailles, conditions particulieres, duree de mission</li>
  <li><strong>Bon de commande</strong> : certains grands comptes imposent un BC avant la facture</li>
  <li><strong>E-facturation obligatoire a partir de 2027</strong> : les consultants qui facturent des entreprises devront emettre des factures electroniques via une plateforme agreee</li>
</ul>

<h2>Comparatif des logiciels de facturation pour consultants</h2>
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:1rem 0;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Prix/mois</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Devis & acomptes</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Suivi missions</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">E-facturation 2027</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Pennylane</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">26€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, avec relances auto</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Via projets</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, plateforme agreee</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Indy</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">9,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Devis simples</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Non</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">En cours</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Tiime</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">11€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Non</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Axonaut</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">34,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, pipeline CRM</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, gestion projets</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;font-weight:600;">Finom</td>
      <td style="padding:0.75rem;">0€ (compte pro)</td>
      <td style="padding:0.75rem;">Devis basiques</td>
      <td style="padding:0.75rem;">Non</td>
      <td style="padding:0.75rem;">Non</td>
    </tr>
  </tbody>
</table>

<h2>Pennylane : le choix des consultants avec un expert-comptable</h2>
<p><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> s'est impose comme la reference pour les consultants independants qui veulent un outil professionnel connecte a leur expert-comptable. Points forts pour les consultants :</p>
<ul>
  <li><strong>Devis convertibles en factures</strong> en un clic, avec suivi du statut (accepte, refuse, en attente)</li>
  <li><strong>Facturation d'acomptes</strong> puis solde automatique sur la meme mission</li>
  <li><strong>Rappels de paiement automatiques</strong> parametrables par client (utile pour les grands comptes qui payent a 60 jours)</li>
  <li><strong>Vision comptable en temps reel</strong> : votre expert-comptable acces en lecture, plus besoin d'envoyer des exports</li>
  <li><strong>Plateforme agreee e-facturation PDFactor</strong> : deja conforme pour 2027</li>
</ul>
<p>Tarif : 26€ HT/mois. Essai gratuit 15 jours. <a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Tester Pennylane gratuitement</a></p>

<h2>Axonaut : pour les consultants qui gerent plusieurs clients en parallele</h2>
<p><a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Axonaut</a> est l'outil le plus complet pour un consultant qui jongle entre plusieurs missions simultanees. C'est un ERP leger qui integre CRM, projets, facturation et comptabilite.</p>
<ul>
  <li><strong>Pipeline commercial</strong> : suivez vos prospects et convertissez-les en missions</li>
  <li><strong>Gestion de projets integree</strong> : chaque mission est un projet avec ses taches, ses jalons et son budget</li>
  <li><strong>Facturation au temps passe</strong> : chronometre integre ou saisie manuelle des heures</li>
  <li><strong>Devis professionnels</strong> avec conditions particulieres et termes contractuels</li>
  <li><strong>Tableau de bord rentabilite</strong> : cout de mission vs revenus par client</li>
</ul>
<p>Tarif : 34,99€ HT/mois (fonctionnalites illimitees). <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Essayer Axonaut 15 jours gratuits</a></p>

<h2>Indy : l'option economique pour le consultant en micro-entreprise</h2>
<p>Si vous etes consultant en micro-entreprise avec un chiffre d'affaires modere (sous 36 500€/an), <a href="https://www.indy.fr/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog&ae=2183" rel="nofollow sponsored">Indy</a> offre un bon rapport qualite-prix.</p>
<ul>
  <li>Facturation simple et rapide en moins de 2 minutes</li>
  <li>Declaration de revenus pre-remplie pour l'URSSAF</li>
  <li>Connexion bancaire automatique</li>
  <li>Pas de comptabilite TVA (adapte si vous etes en franchise)</li>
</ul>
<p>Tarif : 9,99€ HT/mois. <a href="https://www.indy.fr/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog&ae=2183" rel="nofollow sponsored">Essayer Indy gratuitement</a></p>

<h2>Mentions obligatoires sur une facture de consultant</h2>
<p>Une facture de consulting doit contenir les mentions classiques d'une facture professionnelle, plus quelques elements specifiques :</p>
<ul>
  <li>Numero de facture chronologique</li>
  <li>Date d'emission et date d'execution de la prestation</li>
  <li>Nature detaillee de la mission (evitez "Prestations de conseil" trop vague)</li>
  <li>Nombre de jours ou d'heures avec le TJM ou taux horaire</li>
  <li>Vos coordonnees completes et numero SIRET</li>
  <li>Coordonnees du client avec son numero SIRET si c'est une entreprise</li>
  <li>Taux de TVA applicable (ou mention franchise si applicable)</li>
  <li>Conditions de paiement et penalites de retard</li>
</ul>

<h2>E-facturation 2027 : ce que les consultants doivent savoir</h2>
<p>A partir du 1er septembre 2027, tous les consultants qui facturent des entreprises francaises assujetties a la TVA devront emettre leurs factures via une plateforme de dematierialisation partenaire (PDP) ou le portail public Chorus Pro.</p>
<p>Ce que cela signifie concretement :</p>
<ul>
  <li>Vos factures Word ou Excel ne seront plus acceptees</li>
  <li>Vous devrez passer par un logiciel connecte a une PDP agreee</li>
  <li>Pennylane et Tiime ont deja leur plateforme agreee</li>
  <li>Axonaut sera conforme via un partenariat PDP</li>
</ul>

<h2>FAQ logiciel de facturation consultant</h2>
<p><strong>Quelle est la difference entre un logiciel de facturation et un ERP pour consultant ?</strong> Un logiciel de facturation (Indy, Tiime) gere uniquement l'edition et le suivi des factures. Un ERP (Axonaut) integre aussi le CRM, la gestion de projets et la comptabilite. Pour un consultant avec plusieurs clients reguliers, l'ERP fait gagner beaucoup de temps. Pour un consultant debutant, un logiciel simple suffit.</p>
<p><strong>Puis-je facturer en devises etrangeres avec ces logiciels ?</strong> Pennylane et Axonaut permettent la facturation en devises etrangeres. Indy et Tiime sont limites a l'euro. Si vous facturez des clients etrangers en dollars ou livres sterling, Pennylane est le plus adapte.</p>
<p><strong>Un consultant en portage salarial a-t-il besoin d'un logiciel de facturation ?</strong> Non. En portage salarial, c'est la societe de portage qui emet les factures en votre nom. Vous n'avez pas a gerer la facturation. En revanche, un outil de suivi de temps peut etre utile pour justifier vos jours travailles.</p>
<p><strong>Comment facturer un acompte de 30% puis le solde avec ces logiciels ?</strong> Avec Pennylane et Axonaut, vous creez d'abord une facture d'acompte (30% du montant total), puis une facture de solde qui deduit automatiquement l'acompte deja paye. Indy et Tiime permettent aussi les acomptes mais avec moins d'automatisation.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-graphiste',
    title: 'Meilleur logiciel de facturation pour graphiste freelance en 2026 : notre guide',
    excerpt: 'Graphiste independant : quel logiciel de facturation choisir pour gerer devis, droits image, acomptes et relances ? Comparatif 2026 adapte aux metiers du design et de la communication visuelle.',
    date: '2026-11-17',
    readTime: 11,
    category: 'Guides metier',
    keywords: ['logiciel facturation graphiste', 'facturation graphiste freelance', 'facturation droits image', 'logiciel devis graphiste', 'facturation independant design', 'outil comptabilite graphiste 2026'],
    image: '/blog/logiciel-facturation-graphiste.svg',
    metaDescription: 'Quel logiciel de facturation pour graphiste freelance ? Comparatif 2026 : Indy, Tiime, Pennylane, Axonaut. Devis, droits image, acomptes. Guide pratique.',
    content: `
<h2>Graphiste freelance : les specificites de votre facturation</h2>
<div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Notre selection pour graphistes</p>
  <p style="margin:0.5rem 0 0;color:#92400e;">Indy ou Tiime pour les graphistes en micro-entreprise, Pennylane pour ceux avec TVA et expert-comptable, Axonaut pour ceux qui gerent une agence ou plusieurs collaborateurs.</p>
</div>
<p>Graphiste freelance, les specificites de votre metier ont un impact direct sur votre facturation. Contrairement a d'autres freelances, vous devez souvent gerer :</p>
<ul>
  <li><strong>Les droits de cession</strong> : remuneration separee de la creation et des droits d'exploitation (presse, web, edition...)</li>
  <li><strong>Les acomptes obligatoires</strong> : standard dans le secteur, generalement 30 a 50% a la commande</li>
  <li><strong>Les retouches incluses vs non incluses</strong> : clairement indique dans vos devis pour eviter les litiges</li>
  <li><strong>La facturation en heures ou au forfait</strong> : selon votre organisation</li>
  <li><strong>Les frais techniques</strong> : impression, photographies d'illustration, polices sous licence...</li>
</ul>
<p>Un bon logiciel de facturation pour graphiste doit permettre de creer des devis detailles avec lignes multiples, de convertir le devis en facture en un clic, et de gerer les acomptes simplement.</p>

<h2>Comparatif logiciels de facturation pour graphistes</h2>
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:1rem 0;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Prix/mois</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Devis multi-lignes</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Acomptes</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Indy</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">9,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Ideal micro-entrepreneur</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Tiime</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">11€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Interface intuitive</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Pennylane</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">26€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, automatises</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Avec expert-comptable</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Axonaut</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">34,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, avec catalogue</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Pour agences / equipes</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;font-weight:600;">Finom</td>
      <td style="padding:0.75rem;">Gratuit</td>
      <td style="padding:0.75rem;">Basique</td>
      <td style="padding:0.75rem;">Non</td>
      <td style="padding:0.75rem;">Debutant uniquement</td>
    </tr>
  </tbody>
</table>

<h2>Indy : l'outil prefere des graphistes en micro-entreprise</h2>
<p><a href="https://www.indy.fr/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog&ae=2183" rel="nofollow sponsored">Indy</a> est particulierement populaire chez les graphistes freelance, et ce n'est pas un hasard. L'interface est claire, les devis sont personnalisables avec logo et couleurs de marque, et la conversion devis-facture se fait en un clic.</p>
<p>Ce qui plaît aux graphistes chez Indy :</p>
<ul>
  <li>Modeles de documents personnalisables avec votre identite visuelle</li>
  <li>Lignes de devis multiples pour separer creation, droits et frais techniques</li>
  <li>Connexion bancaire pour reconcilier les paiements automatiquement</li>
  <li>Tableau de bord simple : chiffre d'affaires, factures en attente, cotisations estimees</li>
  <li>Application mobile disponible pour facturer depuis n'importe ou</li>
</ul>
<p>Limite principale : pas de suivi de temps integre. Si vous facturez a l'heure, vous devrez utiliser un outil externe (Toggl, Harvest) et reporter les heures dans Indy.</p>
<p><a href="https://www.indy.fr/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog&ae=2183" rel="nofollow sponsored">Essayer Indy gratuitement pendant 30 jours</a></p>

<h2>Tiime : pour le graphiste qui veut une interface soignee</h2>
<p><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> est l'outil qu'on recommande aux graphistes qui accordent de l'importance au detail visuel jusque dans leurs outils. L'application est reellement belle et bien pensee.</p>
<ul>
  <li>Interface moderne tres agreable a utiliser</li>
  <li>Modeles de devis et factures personnalisables</li>
  <li>Gestion des acomptes integree</li>
  <li>Connexion avec Tiime Account pour la comptabilite</li>
  <li>Compatible e-facturation 2027</li>
</ul>
<p><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tester Tiime gratuitement</a></p>

<h2>Comment structurer une facture de graphiste : droits et creation</h2>
<p>La question des droits d'auteur est specifique aux graphistes et creatifs. En France, le Code de la propriete intellectuelle reconnait aux graphistes un droit d'auteur sur leurs creations. Quand vous cedez ces droits a un client, vous pouvez (et devez) le facturer separement.</p>
<p>Structure recommandee d'une facture de graphiste :</p>
<ul>
  <li><strong>Honoraires de creation</strong> : temps passe sur la creation artistique</li>
  <li><strong>Cession de droits</strong> : type (exclusif/non exclusif), supports, duree, territoire</li>
  <li><strong>Frais techniques</strong> : impression, licence photo, police de caracteres</li>
  <li><strong>Total HT, TVA, Total TTC</strong></li>
</ul>
<p>Cette structure protege juridiquement vos droits et clarifie ce que le client peut faire avec vos creations. Tous les logiciels cites permettent de creer ce type de facture multi-lignes.</p>

<h2>Faut-il opter pour la TVA quand on est graphiste freelance ?</h2>
<p>En micro-entreprise, vous etes en franchise de TVA jusqu'a 36 500€ de CA annuel. Au-dela, ou si vous optez volontairement pour la TVA, vous devez facturer la TVA a vos clients. Les avantages d'opter pour la TVA :</p>
<ul>
  <li>Vous recuperez la TVA sur vos achats (logiciels, materiel, formation)</li>
  <li>Vos clients professionnels peuvent deduire la TVA, ce qui est neutre pour eux</li>
  <li>Vous avez acces a plus de logiciels comptables</li>
</ul>
<p>Si vous avez beaucoup d'achats professionnels (abonnements Adobe, materiel photo, stockage cloud), opter pour la TVA peut etre financierement avantageux meme sous le seuil.</p>

<h2>FAQ facturation graphiste freelance</h2>
<p><strong>Dois-je mentionner les droits d'auteur sur mes factures ?</strong> Oui, si vous cedez des droits d'exploitation. Precisez le type de droits cedes (reproduction, representation, adaptation), les supports (web, print, publicite), la duree (1 an, 5 ans, perpetuite) et le territoire (France, monde). Cette mention vous protege et evite les malentendus.</p>
<p><strong>Comment facturer un logo : forfait ou TJM ?</strong> Les deux approches fonctionnent. La facturation au forfait est plus courante pour les projets creatifs (creation de logo, charte graphique) car elle donne de la visibilite au client sur le cout total. La facturation au temps est plus adaptee pour le travail de direction artistique continue ou les retouches imprevues.</p>
<p><strong>Un graphiste peut-il refuser de ceder ses droits d'auteur ?</strong> Oui. Par defaut, vous conservez vos droits d'auteur sur vos creations. La cession doit etre explicitement contractualisee et remuneree. Un client qui vous demande de ceder tous les droits pour une somme modique peut etre negocie : proposez une cession limitee dans le temps ou les supports.</p>
<p><strong>Quel logiciel de facturation pour une micro-agence de graphisme ?</strong> Des que vous avez 2 graphistes ou plus, Axonaut devient interessant pour la gestion de projets et la repartition des taches. Pour une agence plus importante, pensez a des outils specialises comme Studio Designer ou Bonsai.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-developpeur-web',
    title: 'Meilleur logiciel de facturation pour developpeur web freelance en 2026',
    excerpt: 'Developpeur web freelance ou en portage ? Choisissez le bon outil de facturation : TJM, contrats recurrents, maintenance mensuelle, TVA. Comparatif 2026 adapte aux devs.',
    date: '2026-11-17',
    readTime: 11,
    category: 'Guides metier',
    keywords: ['logiciel facturation developpeur web', 'facturation freelance dev', 'facturation TJM developpeur', 'logiciel comptabilite developpeur independant', 'facturation maintenance web', 'outil facturation tech freelance 2026'],
    image: '/blog/logiciel-facturation-developpeur-web.svg',
    metaDescription: 'Logiciel de facturation pour developpeur web freelance 2026 : TJM, maintenance mensuelle, contrats recurrents. Comparatif Indy, Pennylane, Tiime, Axonaut.',
    content: `
<h2>Developpeur web freelance : les particularites de votre facturation</h2>
<div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Notre selection pour devs freelance</p>
  <p style="margin:0.5rem 0 0;color:#92400e;">Indy pour les micro-entrepreneurs sous 36 500€/an, Pennylane pour ceux avec TVA et multi-clients, Axonaut pour les devs qui gerent contrats recurrents et projets en parallele.</p>
</div>
<p>En tant que developpeur web freelance, votre facturation presente des specificites que n'ont pas les autres freelances :</p>
<ul>
  <li><strong>Facturation au TJM (Taux Journalier Moyen)</strong> : standard dans la tech, vous facturez X jours par mois a Y€/jour</li>
  <li><strong>Contrats de maintenance recurrents</strong> : beaucoup de devs ont des clients en maintenance mensuelle (MRR)</li>
  <li><strong>Facturation mixte</strong> : projet au forfait + regie au TJM sur le meme mois</li>
  <li><strong>Devis techniques detailles</strong> : specifications, phases de livraison, criteres d'acceptance</li>
  <li><strong>Facturation internationale possible</strong> : certains devs travaillent pour des clients etrangers</li>
</ul>

<h2>Comparatif logiciels de facturation pour developpeurs</h2>
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:1rem 0;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Prix/mois</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Factures recurrentes</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">TJM & temps</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Indy</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">9,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui (duplication)</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Lignes manuelles</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Bon rapport qualite/prix</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Pennylane</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">26€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, automatiques</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Lignes personnalisables</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Multi-devises, e-facto</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Tiime</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">11€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Interface agreable</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:600;">Axonaut</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">34,99€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, contrats recurrents</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Chrono integre</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Ideal MRR + projets</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;font-weight:600;">Finom</td>
      <td style="padding:0.75rem;">Gratuit</td>
      <td style="padding:0.75rem;">Non</td>
      <td style="padding:0.75rem;">Non</td>
      <td style="padding:0.75rem;">Debutant seulement</td>
    </tr>
  </tbody>
</table>

<h2>Axonaut : ideal pour les developpeurs avec des contrats recurrents</h2>
<p>Si vous avez plusieurs clients en maintenance mensuelle, <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Axonaut</a> est l'outil qui va changer votre vie. La gestion des contrats recurrents est son point fort : vous configurez une fois, et les factures sont generees automatiquement chaque mois.</p>
<ul>
  <li><strong>Contrats recurrents</strong> : creez un contrat de maintenance une fois, les factures se generent chaque mois</li>
  <li><strong>Suivi du temps integre</strong> : chronometre dans l'application pour facturer exactement les heures passees</li>
  <li><strong>Gestion de projets</strong> : chaque developpement est un projet avec ses taches et son budget</li>
  <li><strong>CRM integre</strong> : suivez vos clients et vos opportunites depuis le meme outil</li>
  <li><strong>Tableau de bord MRR</strong> : visualisez votre revenu mensuel recurrent</li>
</ul>
<p>Tarif : 34,99€ HT/mois. <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Essayer Axonaut 15 jours gratuits</a></p>

<h2>Pennylane : pour le dev freelance avec TVA et clients grands comptes</h2>
<p><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> est ideal si vous facturez des entreprises avec des TJMs eleves (au-dela de 450€/jour, vous depassez vite les seuils de franchise de TVA).</p>
<ul>
  <li>Facturation en euros et en devises etrangeres (clients US, UK)</li>
  <li>Connexion automatique avec votre expert-comptable</li>
  <li>Rappels de paiement automatiques pour les clients qui oublient de payer</li>
  <li>Tableau de bord TVA pour vos declarations mensuelles ou trimestrielles</li>
  <li>Conforme e-facturation 2027 (plateforme PDFactor agreee)</li>
</ul>
<p><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Tester Pennylane gratuitement</a></p>

<h2>Comment calculer et facturer son TJM en tant que developpeur</h2>
<p>Le TJM (Taux Journalier Moyen) est le mode de facturation standard pour les developpeurs en mission. Quelques reperes pour 2026 :</p>
<ul>
  <li><strong>Junior (0-2 ans)</strong> : 300 a 450€ HT/jour</li>
  <li><strong>Confirme (3-6 ans)</strong> : 450 a 650€ HT/jour</li>
  <li><strong>Senior (7+ ans) / Expert</strong> : 650 a 1 000€ HT/jour</li>
  <li><strong>Architecte / Lead Tech</strong> : 800 a 1 200€ HT/jour</li>
</ul>
<p>Pour votre facture, vous pouvez indiquer : "Developpement X jours x Y€ HT/jour = Z€ HT" ou detailler par phase de projet. Les deux sont valables, le detail par phase est preferable pour les grands comptes qui veulent valider les livrables.</p>

<h2>E-facturation 2027 : impact pour les developpeurs freelance</h2>
<p>En tant que developpeur, vous avez probablement deja entendu parler de la reforme de la facturation electronique. Bonne nouvelle : vous pouvez anticiper des maintenant.</p>
<p>Ce qui va changer pour vous :</p>
<ul>
  <li>Vos factures devront etre envoyees via une Plateforme de Dematierialisation Partenaire (PDP)</li>
  <li>Vos clients entreprises pourront recevoir vos factures automatiquement dans leur comptabilite</li>
  <li>Les factures en PDF par email ne seront plus acceptees (sauf pour les clients particuliers)</li>
</ul>
<p>Les logiciels comme Pennylane, Tiime et Axonaut sont deja en train de se connecter aux PDP agreees. Si vous utilisez encore un traitement de texte, c'est le moment de migrer vers un outil compatible.</p>

<h2>FAQ facturation developpeur web freelance</h2>
<p><strong>Comment facturer une mission de regie a un client grands comptes ?</strong> En regie, vous facturez le nombre de jours travailles au TJM. Vous avez generalement un compte-rendu d'activite (CRA) a faire signer par le client avant de facturer. La facture mentionne le nombre de jours, le TJM, et fait reference au bon de commande du client.</p>
<p><strong>Puis-je facturer mes abonnements (hebergement, outils) a mes clients de maintenance ?</strong> Oui, vous pouvez refacturer les abonnements que vous avez souscrits pour le compte de votre client. Vous pouvez soit inclure ces frais dans votre forfait de maintenance, soit les facturer en refacturation exacte (au prix paye) ou avec une marge (ce qui est legal).</p>
<p><strong>Comment facturer une astreinte ou un deboggage urgent le week-end ?</strong> Precisez dans votre contrat et sur votre devis les conditions d'intervention urgente (delai de reponse, tarif specifique, disponibilite). Les astreintes peuvent etre facturees a un tarif superieur au TJM standard. Mentionnez clairement "Intervention urgente - 2h x 150€/h = 300€" sur la facture.</p>
<p><strong>Faut-il un contrat de maintenance ecrit avant de facturer ?</strong> Oui, absolument. Sans contrat, vous n'avez aucun recours si le client conteste la facture ou refuse de payer. Un contrat de maintenance definit le perimetre (nombre de corrections incluses, temps de reponse, exclusions), la duree, le prix mensuel et les conditions de resiliation. Les logiciels comme Axonaut vous permettent de les gerer directement.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-auto-entrepreneur',
    title: 'Logiciel de facturation pour auto-entrepreneur : guide complet 2026 (gratuit ou payant ?)',
    excerpt: 'Tiime, Indy, Freebe, Pennylane : quel logiciel de facturation choisir quand on est auto-entrepreneur ou micro-entrepreneur ? Comparatif complet avec options gratuites, mentions obligatoires et conformite e-facturation 2027.',
    date: '2026-11-17',
    readTime: 14,
    category: 'Guides debutants',
    keywords: ['logiciel facturation auto entrepreneur', 'facturation micro entreprise', 'logiciel facturation gratuit auto entrepreneur', 'meilleur logiciel facturation auto entrepreneur 2026', 'facturation micro entrepreneur gratuit', 'application facturation auto entrepreneur'],
    image: '/blog/logiciel-facturation-auto-entrepreneur.svg',
    metaTitle: 'Logiciel de facturation auto-entrepreneur : comparatif 2026 (gratuit + payant)',
    metaDescription: 'Quel logiciel de facturation pour auto-entrepreneur en 2026 ? Tiime (gratuit), Indy, Freebe, Pennylane. Mentions obligatoires, TVA, e-facturation. Guide complet.',
    content: `
<h2>Logiciel de facturation pour auto-entrepreneur : notre selection 2026</h2>
<div style="background:#eff6ff;border-left:4px solid #3b82f6;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Resume rapide</p>
  <p style="margin:0.5rem 0 0;color:#1e40af;">Pour debuter : <strong>Tiime</strong> (gratuit, sans engagement). Pour aller plus loin avec synchro bancaire : <strong>Indy</strong> a 7€/mois. Pour une gestion complete devis-factures-CA : <strong>Freebe</strong> a 9€/mois. Comparatif detaille ci-dessous.</p>
</div>
<p>En France, plus de 2 millions d'auto-entrepreneurs emettent des factures chaque mois. La bonne nouvelle : il existe des solutions gratuites et conformes pour les micro-entreprises. La mauvaise nouvelle : beaucoup utilisent encore Word ou Excel, ce qui les expose a des factures non conformes et des complications fiscales.</p>
<p>Ce guide vous aide a choisir le bon logiciel selon votre situation : si vous demarrez, si vous avez deja du volume, si vous voulez une solution qui evolue avec vous.</p>

<h2>Quelle est la difference entre auto-entrepreneur et micro-entrepreneur ?</h2>
<p>Depuis 2016, les termes sont officiellement synonymes : le regime de l'auto-entrepreneur a ete integre dans le regime micro-entreprise. Dans cet article, nous utilisons les deux termes de facon interchangeable. Ce qui compte pour votre logiciel de facturation, c'est votre situation :</p>
<ul>
  <li><strong>Micro-entreprise sous le seuil de franchise TVA</strong> (moins de 37 500€ de CA annuel pour les prestations de services) : vous ne facturez pas la TVA, vous mentionnez "TVA non applicable - art. 293 B du CGI"</li>
  <li><strong>Micro-entreprise assujettie a la TVA</strong> (au-dela du seuil ou option volontaire) : vous collectez la TVA et devez la declarer</li>
  <li><strong>Auto-entrepreneur avec option versement liberatoire</strong> : votre logiciel doit suivre votre CA mensuel ou trimestriel pour votre declaration URSSAF</li>
</ul>

<h2>Les mentions obligatoires sur une facture auto-entrepreneur</h2>
<p>Une facture auto-entrepreneur non conforme peut entrainer un refus de paiement du client, un redressement fiscal, ou une amende. Voici les mentions que tout logiciel de facturation conforme doit generer automatiquement :</p>
<ul>
  <li><strong>Vos coordonnees completes :</strong> nom, prenom, adresse, telephone, email</li>
  <li><strong>Votre numero SIRET</strong> (14 chiffres)</li>
  <li><strong>La forme juridique :</strong> "Entreprise individuelle" ou "Micro-entreprise"</li>
  <li><strong>Un numero de facture unique et chronologique</strong> (ex : FAC-2026-001)</li>
  <li><strong>La date d'emission de la facture</strong></li>
  <li><strong>Les coordonnees du client</strong> (nom ou raison sociale, adresse)</li>
  <li><strong>Le detail des prestations ou produits</strong> avec quantite et prix unitaire HT</li>
  <li><strong>La mention TVA</strong> : soit le taux et le montant, soit "TVA non applicable - art. 293 B du CGI" si vous etes en franchise de base</li>
  <li><strong>La date limite de paiement</strong> et les conditions de reglement</li>
  <li><strong>Les penalites de retard</strong> : obligatoires entre professionnels (au minimum 3 fois le taux d'interet legal)</li>
</ul>
<p>Un bon logiciel de facturation integre toutes ces mentions par defaut et vous empeche d'envoyer une facture incomplete.</p>

<h2>Comparatif des meilleurs logiciels de facturation pour auto-entrepreneurs</h2>
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:1rem 0;">
  <thead>
    <tr style="background:#f1f5f9;">
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Logiciel</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Prix/mois</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Gratuit ?</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Synchro bancaire</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">Suivi CA URSSAF</th>
      <th style="padding:0.75rem;text-align:left;border-bottom:2px solid #e2e8f0;">E-fact. 2027</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:700;"><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a></td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:700;color:#16a34a;">0€ (gratuit)</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui, sans limite</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Plan payant</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:700;"><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a></td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">7€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">30j essai</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Incluse</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">En cours</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:700;"><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog-ae" rel="nofollow sponsored">Freebe</a></td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">9€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">30j essai</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Incluse</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
    </tr>
    <tr style="background:#ffffff;">
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;font-weight:700;"><a href="https://c3po.link/nQR5AyKCjc" rel="nofollow sponsored">Shine</a></td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">7,90€</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Non</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Incluse (compte pro)</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">Oui</td>
      <td style="padding:0.75rem;border-bottom:1px solid #e2e8f0;">En cours</td>
    </tr>
    <tr style="background:#f8fafc;">
      <td style="padding:0.75rem;font-weight:700;"><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a></td>
      <td style="padding:0.75rem;">26€</td>
      <td style="padding:0.75rem;">14j essai</td>
      <td style="padding:0.75rem;">Incluse</td>
      <td style="padding:0.75rem;">Oui</td>
      <td style="padding:0.75rem;">Certifie</td>
    </tr>
  </tbody>
</table>

<h2>Tiime : le meilleur logiciel de facturation gratuit pour auto-entrepreneur</h2>
<p><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> propose un plan entierement gratuit, sans limite de factures, sans engagement. C'est notre recommandation numero 1 pour les auto-entrepreneurs qui demarrent ou qui emettent peu de factures par mois.</p>
<p>Ce que vous obtenez gratuitement :</p>
<ul>
  <li>Creation et envoi de factures conformes en PDF illimitees</li>
  <li>Devis convertibles en factures</li>
  <li>Suivi des paiements (paye / en attente / en retard)</li>
  <li>Tableau de bord CA mensuel et annuel</li>
  <li>Modeles de factures personnalisables avec votre logo</li>
  <li>Application mobile iOS et Android</li>
</ul>
<p>Limite du plan gratuit : pas de synchronisation bancaire automatique. Vous devez saisir manuellement vos encaissements. C'est suffisant si vous avez moins de 5-10 factures par mois.</p>
<p>Le plan payant Tiime (11€/mois) ajoute la synchro bancaire, la categorisation automatique des transactions et les relances automatiques. <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Essayer Tiime gratuitement</a></p>

<h2>Indy : la solution a 7€/mois avec synchro bancaire incluse</h2>
<p><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> est taille pour les micro-entrepreneurs qui veulent gagner du temps sur leur comptabilite. A 7€/mois, c'est l'un des rapports qualite-prix les plus eleves du marche.</p>
<p>Points forts d'Indy pour les auto-entrepreneurs :</p>
<ul>
  <li><strong>Synchronisation bancaire automatique</strong> avec plus de 300 banques francaises</li>
  <li><strong>Categorisation intelligente</strong> des depenses pour votre comptabilite</li>
  <li><strong>Suivi URSSAF integre</strong> : calcul automatique de vos cotisations en fonction de votre CA</li>
  <li><strong>Declaration simplifiee</strong> : Indy vous calcule ce que vous devez declarer chaque mois ou trimestre</li>
  <li><strong>Facturation complete</strong> : factures, devis, avoirs, avec mentions legales automatiques</li>
  <li><strong>Application mobile complète</strong> pour facturer depuis votre smartphone</li>
</ul>
<p>Indy est ideal si vous voulez arreter de jongler entre votre banque, un tableau Excel et vos factures. <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Essayer Indy 30 jours gratuitement</a></p>

<h2>Freebe : pour les freelances qui veulent gerer toute leur activite</h2>
<p><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog-ae" rel="nofollow sponsored">Freebe</a> est l'outil le plus complet pour les auto-entrepreneurs qui ont deja un volume d'activite regulier et veulent une vision 360 de leur business.</p>
<p>Ce qui distingue Freebe des autres :</p>
<ul>
  <li><strong>Tableau de bord previsionnel</strong> : visualisez votre CA prevu sur les 3 prochains mois</li>
  <li><strong>Suivi du temps integre</strong> : comptez vos heures par client et par projet</li>
  <li><strong>Pipeline commercial</strong> : suivez vos prospects du devis signe a la facture payee</li>
  <li><strong>Notes de frais</strong> : photographiez vos tickets de caisse avec votre telephone</li>
  <li><strong>Alerte seuil TVA</strong> : Freebe vous alerte automatiquement quand vous approchez du seuil de franchise de TVA</li>
  <li><strong>Export comptable</strong> : generez votre FEC (Fichier des Ecritures Comptables) si votre expert-comptable en a besoin</li>
</ul>
<p>A 9€/mois avec 30 jours d'essai gratuit. <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog-ae" rel="nofollow sponsored">Tester Freebe gratuitement</a></p>

<h2>Dois-je facturer la TVA en tant qu'auto-entrepreneur ?</h2>
<p>La reponse depend de votre chiffre d'affaires et de votre activite. En 2026, le seuil de franchise de TVA est de :</p>
<ul>
  <li><strong>37 500€/an</strong> pour les prestations de services (consultants, formateurs, developpeurs, graphistes, etc.)</li>
  <li><strong>85 000€/an</strong> pour les activites commerciales et l'hebergement</li>
  <li><strong>50 000€/an</strong> pour les avocats et les auteurs et artistes-interpretes (35 000€ pour leurs autres activites)</li>
</ul>
<p>Si votre CA reste sous ces seuils : vous ne facturez pas la TVA et vous mentionnez sur chaque facture "TVA non applicable - art. 293 B du CGI". Votre client ne paie que le montant HT.</p>
<p>Si vous depassez ces seuils (ou si vous optez volontairement pour la TVA) : vous devez collecter la TVA et la reverser a l'administration fiscale. Votre logiciel de facturation doit gerer les taux de TVA, les declarations et le calcul automatique.</p>
<p>Attention : le depassement du seuil ne se traduit pas par une TVA immediate. Vous avez jusqu'au 31 decembre de l'annee du depassement pour commencer a facturer la TVA. Mais mieux vaut anticiper en choisissant un logiciel qui peut switcher facilement.</p>

<h2>Quelle est la difference entre une facture et un recu ?</h2>
<p>Un <strong>recu</strong> est un document que vous remettez apres encaissement (pour confirmer que le paiement a ete recu). Une <strong>facture</strong> est un document commercial et fiscal que vous emettez pour reclamer un paiement ou confirmer une vente.</p>
<p>En tant qu'auto-entrepreneur, vous devez emettre une facture dans deux cas :</p>
<ul>
  <li>Pour toute prestation a un autre professionnel (B2B)</li>
  <li>Pour toute prestation a un particulier si ce dernier le demande, ou si le montant depasse 25€ TTC</li>
</ul>
<p>Ne confondez pas non plus la facture avec le devis (document commercial avant la prestation) ou l'avoir (correction d'une facture emise en trop).</p>

<h2>E-facturation 2027 : ce que les auto-entrepreneurs doivent savoir</h2>
<p>La reforme de la facturation electronique entree en vigueur progressivement en France concerne aussi les auto-entrepreneurs. Voici ce qui change :</p>
<ul>
  <li><strong>Depuis septembre 2026</strong> : toutes les entreprises peuvent recevoir des factures electroniques via les nouvelles plateformes</li>
  <li><strong>A partir de 2027-2028 (selon la taille de l'entreprise)</strong> : obligation d'emettre des factures electroniques pour les transactions B2B</li>
  <li><strong>Pour les auto-entrepreneurs</strong> : l'obligation d'emission interviendra en dernier (PME et micro-entreprises en 2027-2028)</li>
</ul>
<p>Ce que cela change concretement : vos factures devront transiter par une Plateforme de Dematerialisation Partenaire (PDP) ou par le Portail Public de Facturation (PPF). Les logiciels comme Tiime, Pennylane et Freebe sont deja en train de s'adapter. C'est une raison supplementaire de passer a un outil dedie plutot que de rester sur Word.</p>

<h2>Peut-on vraiment facturer gratuitement en tant qu'auto-entrepreneur ?</h2>
<p>Oui. Plusieurs solutions permettent de facturer sans payer d'abonnement :</p>
<ul>
  <li><strong>Tiime (plan gratuit)</strong> : factures et devis illimites, 100% conforme</li>
  <li><strong>facturationpro.com</strong> : generateur de factures en ligne gratuit, sans inscription</li>
  <li><strong>Google Docs avec un modele</strong> : fonctionnel mais risque d'oublis de mentions obligatoires</li>
</ul>
<p>La question n'est pas "est-ce que je peux facturer gratuitement" mais "est-ce que le temps que je perds a gerer mes factures manuellement vaut plus que 7-9€/mois". Pour la plupart des auto-entrepreneurs actifs, la reponse est oui.</p>
<p>Un logiciel de facturation vous fait gagner 1 a 2 heures par mois en moyenne. Si votre TJM est de 300€, c'est 50-100€ de temps economise pour 7-9€ d'abonnement.</p>

<h2>Notre recommandation selon votre profil</h2>
<div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#15803d;">Vous venez de creer votre auto-entreprise</p>
  <p style="margin:0.5rem 0 0;color:#166534;">Commencez avec <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime gratuit</a>. Zero risque, zero engagement. Vous passerez a un plan paye quand vous aurez un volume regulier de factures.</p>
</div>
<div style="background:#eff6ff;border:1px solid #bfdbfe;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#1d4ed8;">Vous avez deja une activite reguliere (5+ clients/mois)</p>
  <p style="margin:0.5rem 0 0;color:#1e40af;"><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy a 7€/mois</a> avec synchro bancaire incluse. La categorisation automatique de vos transactions vaut largement l'abonnement si vous avez des achats professionnels reguliers.</p>
</div>
<div style="background:#fef3c7;border:1px solid #fde68a;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#92400e;">Vous voulez une vision complete de votre activite freelance</p>
  <p style="margin:0.5rem 0 0;color:#78350f;"><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog-ae" rel="nofollow sponsored">Freebe a 9€/mois</a> est fait pour vous. Pipeline, suivi du temps, previsionnel CA et alerte seuil TVA en un seul outil.</p>
</div>
<div style="background:#fdf4ff;border:1px solid #e9d5ff;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#6b21a8;">Vous travaillez avec un expert-comptable</p>
  <p style="margin:0.5rem 0 0;color:#581c87;"><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane a 26€/mois</a> est la reference pour partager en temps reel votre comptabilite avec votre EC. Les echanges de fichiers Excel disparaissent.</p>
</div>

<h2>FAQ logiciel facturation auto-entrepreneur</h2>
<p><strong>Un auto-entrepreneur doit-il conserver ses factures ? Combien de temps ?</strong> Oui. Les factures doivent etre conservees pendant 10 ans (articles L123-22 et R123-173 du Code de commerce). En version papier ou electronique, avec garantie d'integrite. Tous les logiciels de facturation gardes dans cet article assurent l'archivage automatique dans le cloud.</p>
<p><strong>Puis-je utiliser un modele Word pour facturer en tant qu'auto-entrepreneur ?</strong> Techniquement oui, mais c'est risque. Les modeles Word ne numerotent pas les factures automatiquement, ne garantissent pas les mentions obligatoires et ne vous alertent pas en cas d'oubli. En cas de controle fiscal, une facture non conforme peut entrainer une requalification des charges. Un logiciel dedie elimine ce risque.</p>
<p><strong>Est-ce que Tiime est vraiment gratuit ou y a-t-il des frais caches ?</strong> Le plan Tiime facturation est gratuit sans limite de factures, sans carte de credit requise. Les fonctionnalites avancees (synchro bancaire, relances auto) sont sur plan payant a partir de 11€/mois. Pas de frais caches sur le plan gratuit.</p>
<p><strong>Comment passer a la TVA quand je depasse le seuil de franchise ?</strong> Vous devez contacter l'administration fiscale pour obtenir un numero de TVA intracommunautaire. Dans votre logiciel, vous activez le parametre TVA et choisissez votre regime (mensuel ou trimestriel). Vos prochaines factures incluront automatiquement la TVA. Les factures emises avant le depassement restent en franchise.</p>
<p><strong>Puis-je utiliser mon logiciel de facturation pour ma declaration URSSAF ?</strong> Les logiciels comme Indy et Freebe vous donnent un recapitulatif de votre CA par periode (mensuel ou trimestriel) que vous utilisez pour votre declaration sur autoentrepreneur.urssaf.fr. Ils ne declarent pas automatiquement a votre place (cela necessite votre identifiant URSSAF), mais le calcul est fait pour vous.
    `.trim(),
  },
  {
    slug: 'creer-facture-conforme-france',
    title: 'Creer une facture conforme en France : guide complet 2026 (mentions, modele, outils)',
    excerpt: 'Comment creer une facture conforme aux exigences legales francaises ? Mentions obligatoires, numerotation, TVA, archivage, e-facturation 2027. Guide pas a pas avec modeles et outils gratuits.',
    date: '2026-11-18',
    readTime: 12,
    category: 'Guides debutants',
    keywords: ['creer facture conforme france', 'mentions obligatoires facture', 'modele facture conforme', 'facture legale france', 'comment faire une facture conforme', 'facture freelance conforme'],
    image: '/blog/creer-facture-conforme-france.svg',
    metaTitle: 'Creer une facture conforme en France 2026 : guide + mentions obligatoires',
    metaDescription: 'Toutes les mentions obligatoires pour creer une facture conforme en France en 2026. Modele, numerotation, TVA, archivage, e-facturation. Guide complet gratuit.',
    content: `
<h2>Creer une facture conforme en France : les bases</h2>
<div style="background:#eff6ff;border-left:4px solid #3b82f6;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:600;font-size:1.05rem;">Resume en 30 secondes</p>
  <p style="margin:0.5rem 0 0;color:#1e40af;">Une facture conforme doit contenir 10 mentions obligatoires, une numerotation chronologique unique, et etre archivee 10 ans. Pour eviter toute erreur : utilisez <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime (gratuit)</a> ou <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy (7€/mois)</a> qui les generent automatiquement.</p>
</div>
<p>En France, une facture non conforme expose a des risques concrets : refus de paiement par le client, rejet des charges par l'administration fiscale, et amende pouvant atteindre 75 000€ pour une personne morale. Pourtant, 38% des independants emettent encore des factures non conformes (source : enquete INPI 2025).</p>
<p>Ce guide couvre toutes les exigences legales pour 2026, avec des exemples concrets et les outils qui automatisent la conformite.</p>

<h2>Les 10 mentions obligatoires sur une facture en France</h2>
<p>Voici les mentions que toute facture doit imperativement contenir selon l'article L441-9 du Code de commerce :</p>

<h3>1. Identification du vendeur (vous)</h3>
<ul>
  <li><strong>Nom ou denomination sociale</strong> : votre nom complet (prenom + nom) pour une EI ou micro-entreprise, ou la raison sociale pour une societe</li>
  <li><strong>Adresse du domicile professionnel</strong> ou siege social</li>
  <li><strong>Numero SIRET</strong> (14 chiffres) - obligatoire depuis 2015</li>
  <li><strong>Forme juridique</strong> : "Micro-entreprise", "EI", "SASU", "EURL", "SAS"...</li>
  <li><strong>Capital social</strong> : obligatoire pour les societes (SASU, EURL, SAS, SARL)</li>
  <li><strong>Numero TVA intracommunautaire</strong> si vous etes assujetti a la TVA (format FR + 2 chiffres + SIREN)</li>
</ul>

<h3>2. Identification du client</h3>
<ul>
  <li><strong>Nom ou denomination sociale du client</strong></li>
  <li><strong>Adresse de facturation</strong> (peut etre differente de l'adresse de livraison)</li>
  <li><strong>Numero TVA intracommunautaire du client</strong> si c'est une entreprise assujettie a la TVA</li>
</ul>

<h3>3. Identification de la facture</h3>
<ul>
  <li><strong>Numero de facture unique</strong> : chronologique et sans rupture (ex : FAC-2026-001, FAC-2026-002...)</li>
  <li><strong>Date d'emission de la facture</strong></li>
  <li><strong>Numero du bon de commande</strong> si votre client en a emis un (surtout important pour les grands comptes)</li>
</ul>

<h3>4. Description de la prestation ou du produit</h3>
<ul>
  <li><strong>Denomination precise</strong> de chaque prestation ou produit</li>
  <li><strong>Quantite</strong> (heures, jours, nombre d'articles...)</li>
  <li><strong>Prix unitaire HT</strong></li>
  <li><strong>Remises et rabais</strong> si applicable</li>
  <li><strong>Montant HT total</strong> par ligne, puis total general HT</li>
</ul>

<h3>5. Informations sur la TVA</h3>
<ul>
  <li>Si vous etes assujetti : <strong>taux de TVA applicable</strong> (20%, 10%, 5,5% ou 2,1%) et <strong>montant de TVA</strong> par taux</li>
  <li>Si vous etes en franchise de base (micro-entreprise sous seuil) : mention <strong>"TVA non applicable - art. 293 B du CGI"</strong></li>
  <li>Si la TVA est due par le client (autoliquidation, services intracommunautaires) : mention <strong>"Autoliquidation - TVA due par le preneur"</strong></li>
</ul>

<h3>6. Montants et conditions de paiement</h3>
<ul>
  <li><strong>Montant TTC</strong> (ou montant HT si TVA non applicable)</li>
  <li><strong>Date limite de paiement</strong> (obligatoire depuis la loi LME 2008)</li>
  <li><strong>Conditions de paiement</strong> : virement, cheque, paiement en ligne, echeances...</li>
  <li><strong>Taux des penalites de retard</strong> : obligatoire entre professionnels, minimum 3 fois le taux d'interet legal (actuellement environ 10,76% en 2026). Exemple : "En cas de retard de paiement, penalites au taux de 10,76% par an."</li>
  <li><strong>Indemnite forfaitaire de recouvrement</strong> : 40€ fixes, obligatoire sur les factures B2B</li>
</ul>

<h2>Exemple de numero de facture conforme</h2>
<p>La numerotation doit etre <strong>chronologique, unique et sans trou</strong>. Voici des formats acceptes :</p>
<div style="background:#f8fafc;border:1px solid #e2e8f0;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;font-family:monospace;">
  <p style="margin:0 0 0.5rem;font-weight:600;">Formats acceptes :</p>
  <p style="margin:0.25rem 0;">FAC-2026-001 / FAC-2026-002 / FAC-2026-003...</p>
  <p style="margin:0.25rem 0;">2026-001 / 2026-002 / 2026-003...</p>
  <p style="margin:0.25rem 0;">F20260001 / F20260002 / F20260003...</p>
  <p style="margin:0.75rem 0 0;color:#ef4444;font-weight:600;">Formats non conformes :</p>
  <p style="margin:0.25rem 0;color:#ef4444;">FAC-2026-001 puis FAC-2026-003 (trou dans la sequence)</p>
  <p style="margin:0.25rem 0;color:#ef4444;">FAC-001 (sans l'annee - risque de doublon d'une annee sur l'autre)</p>
</div>
<p>Attention : <strong>une facture emise ne peut pas etre modifiee ni supprimee</strong>. En cas d'erreur, vous devez emettre un avoir (facture negative) et refaire une nouvelle facture. Les logiciels de facturation gerent cette contrainte automatiquement.</p>

<h2>Les cas particuliers de TVA</h2>
<h3>Franchise en base de TVA (micro-entrepreneurs)</h3>
<p>Si votre chiffre d'affaires est inferieur aux seuils (37 500€ pour les prestations de services, 85 000€ pour les ventes de marchandises en 2026), vous etes en franchise de base. Vos factures doivent mentionner :</p>
<div style="background:#fefce8;border:1px solid #fde047;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;">"TVA non applicable - art. 293 B du CGI"</p>
  <p style="margin:0.5rem 0 0;font-size:0.9rem;">Vous ne facturez pas de TVA, vous n'en recuparez pas non plus. Cette mention est obligatoire et remplace le montant TVA.</p>
</div>

<p>Pour un acompte, la mention de franchise figure aussi sur la facture d'acompte : voir <a href="/blog/facture-acompte-auto-entrepreneur">facture d'acompte pour un auto-entrepreneur</a>.</p>

<h3>Autoliquidation (services a l'etranger)</h3>
<p>Si vous facturez une entreprise etablie dans un autre pays de l'UE, la TVA est due par votre client (autoliquidation). Vos factures doivent mentionner :</p>
<div style="background:#fefce8;border:1px solid #fde047;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;">"Autoliquidation - TVA due par le preneur - Article 196 de la Directive 2006/112/CE"</p>
  <p style="margin:0.5rem 0 0;font-size:0.9rem;">Votre numero TVA intracommunautaire et celui de votre client sont obligatoires sur cette facture.</p>
</div>

<h2>Obligation d'archivage des factures</h2>
<p>Toutes les factures emises et recues doivent etre conservees pendant <strong>10 ans</strong> (article L123-22 et R123-173 du Code de commerce). Cette obligation s'applique aux factures papier comme electroniques.</p>
<p>Pour les factures electroniques, vous devez garantir :</p>
<ul>
  <li><strong>L'authenticite de l'origine</strong> (qui a emis la facture ?)</li>
  <li><strong>L'integrite du contenu</strong> (la facture n'a pas ete modifiee)</li>
  <li><strong>La lisibilite</strong> (la facture doit rester lisible pendant 10 ans)</li>
</ul>
<p>Un logiciel de facturation cloud comme <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> ou <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> garantit automatiquement ces trois conditions et conserve vos factures dans le cloud.</p>

<h2>La facturation electronique obligatoire a partir de 2027</h2>
<p>A partir de septembre 2027 pour les grandes entreprises et 2028 pour les TPE/PME, toutes les factures B2B devront transiter via une Plateforme de Dematerialisation Partenaire (PDP) ou par le Portail Public de Facturation (PPF). Pour les micro-entrepreneurs qui facturent des entreprises, choisir un logiciel compatible des maintenant evite une migration forcee en urgence.</p>
<p>Logiciels en cours de certification PDP : <a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a>, <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a>. <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> est deja certifie.</p>

<h2>Outils pour creer des factures conformes sans effort</h2>
<p>Creer une facture conforme manuellement (Word, Excel) est risque : oubli de mention, mauvaise numerotation, pas d'archivage garanti. Les logiciels dedies generent automatiquement des factures conformes en 2 minutes.</p>

<div style="background:#f0fdf4;border:1px solid #86efac;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#15803d;">Option gratuite : Tiime</p>
  <p style="margin:0.5rem 0 0;color:#166534;"><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime factures</a> est totalement gratuit, sans limite de factures, avec toutes les mentions legales pre-remplies. Ideal pour demarrer. Synchro bancaire disponible sur plan payant (11€/mois).</p>
</div>

<div style="background:#eff6ff;border:1px solid #93c5fd;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#1d4ed8;">Option complete : Indy a 7€/mois</p>
  <p style="margin:0.5rem 0 0;color:#1e40af;"><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> inclut facturation conforme + synchro bancaire + suivi CA URSSAF + relances auto. 1er mois offert. La solution la plus populaire chez les micro-entrepreneurs (200 000+ utilisateurs).</p>
</div>

<div style="background:#fdf4ff;border:1px solid #e9d5ff;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#6b21a8;">Pour les SASU/EURL avec comptable : Pennylane</p>
  <p style="margin:0.5rem 0 0;color:#581c87;"><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane a 26€/mois</a> integre votre expert-comptable directement dans la plateforme. Facturation certifiee e-facturation 2027.</p>
</div>

<h2>FAQ : creer une facture conforme</h2>
<p><strong>Puis-je creer une facture avec Word ou Excel ?</strong> Techniquement oui, mais c'est risque. Sans logiciel dedie, vous devez gerer manuellement la numerotation chronologique, les mentions obligatoires et l'archivage 10 ans. Un seul oubli (ex : penalites de retard manquantes) rend votre facture non conforme. Avec un logiciel comme Tiime (gratuit), la conformite est garantie automatiquement.</p>
<p><strong>Que se passe-t-il si j'oublie une mention obligatoire ?</strong> Votre client peut legitimement refuser de payer en attendant une facture corrigee. En cas de controle fiscal, une facture non conforme peut etre rejetee comme justificatif de charge (pour votre client) et comme preuve de chiffre d'affaires (pour vous). L'amende maximale est de 75 000€ pour une societe, 15 000€ pour un particulier.</p>
<p><strong>Comment corriger une facture deja envoyee ?</strong> Une facture emise ne peut jamais etre modifiee ni supprimee. Pour corriger une erreur, vous devez : (1) emettre un avoir (facture negative du meme montant), (2) creer une nouvelle facture corrigee avec un nouveau numero. Gardez les trois documents (facture originale, avoir, nouvelle facture) dans vos archives.</p>
<p><strong>Dois-je numerote mes factures en continu sur plusieurs annees ?</strong> Oui et non. La loi exige une numerotation chronologique sans rupture, mais vous pouvez reinitialiser a chaque annee civile (ex : FAC-2026-001 en janvier 2026, puis FAC-2027-001 en janvier 2027). L'important est que chaque numero soit unique et qu'il n'y ait pas de trou dans la sequence sur une annee donnee.</p>
<p><strong>Est-ce que je dois envoyer mes factures en PDF ?</strong> Le format PDF est fortement recommande car il garantit l'integrite du document (difficile a modifier). La loi n'impose pas le PDF, mais impose que la facture electronique soit lisible et integre. Certains clients grands comptes exigent contractuellement le PDF. Les logiciels de facturation exportent en PDF automatiquement.</p>
    `.trim(),
  },
  {
    slug: 'facture-electronique-2027-calendrier-pme',
    title: 'Facture electronique 2027 : calendrier et obligations pour les PME',
    excerpt: 'Toutes les PME francaises doivent pouvoir emettre des factures electroniques d\'ici 2028. Calendrier officiel, plateformes certifiees (PDP), Portail Public de Facturation : ce que chaque dirigeant doit preparer des maintenant.',
    date: '2026-11-24',
    readTime: 11,
    category: 'Facturation electronique',
    keywords: ['facture electronique 2027 calendrier', 'facture electronique obligatoire PME', 'calendrier reforme facturation electronique', 'PDP plateforme dematerialisation partenaire', 'e-facturation 2027 2028', 'portail public facturation'],
    image: '/blog/facture-electronique-2027-calendrier.svg',
    metaTitle: 'Facture electronique 2027 : calendrier et obligations PME (guide complet)',
    metaDescription: 'Calendrier officiel de la reforme facture electronique : septembre 2027 pour les grandes entreprises, 2028 pour les PME. PDP, PPF, obligations : tout ce que les dirigeants doivent preparer.',
    content: `
<h2>En bref : ce que change la reforme en 2027</h2>
<div style="background:#eff6ff;border-left:4px solid #3b82f6;padding:1rem 1.25rem;border-radius:8px;margin:1rem 0;">
  <p style="margin:0;font-weight:700;color:#1d4ed8;">A partir de septembre 2027, les grandes entreprises et ETI doivent emettre leurs factures B2B via une plateforme certifiee (PDP) ou le Portail Public de Facturation (PPF). Pour les PME et micro-entreprises, l\'obligation d\'emission arrive en septembre 2028.</p>
  <p style="margin:0.5rem 0 0;color:#1e40af;">La bonne nouvelle : la reception de factures electroniques est deja obligatoire depuis septembre 2026 pour toutes les entreprises assujetties a la TVA. Si votre logiciel de facturation n\'est pas encore compatible, le moment de migrer, c\'est maintenant.</p>
</div>

<h2>Pourquoi cette reforme et qu\'est-ce qu\'une facture electronique ?</h2>
<p>La France generalise la facturation electronique B2B obligatoire dans le cadre de la directive TVA europeenne et pour lutter contre la fraude a la TVA, estimee a 15 milliards d\'euros par an. Une "facture electronique" au sens legal n\'est pas un simple PDF envoye par email : c\'est un document structure (format XML ou JSON) transmis via une infrastructure certifiee, qui permet a l\'administration fiscale de verifier en temps reel les flux de TVA.</p>
<p>Concretement, cela implique trois obligations pour les entreprises :</p>
<ul>
  <li><strong>Emettre</strong> des factures dans un format structure (UBL, CII ou Factur-X) via une PDP ou le PPF</li>
  <li><strong>Recevoir</strong> des factures electroniques de leurs fournisseurs (obligation deja en vigueur depuis septembre 2026)</li>
  <li><strong>Transmettre</strong> certaines donnees de transaction a l\'administration fiscale (e-reporting) pour les ventes B2C et les operations avec l\'etranger</li>
</ul>

<h2>Le calendrier officiel de la reforme (mis a jour novembre 2026)</h2>
<div style="overflow-x:auto;margin:1rem 0;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
  <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Echeance</th>
  <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Obligation</th>
  <th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Concerne</th>
</tr>
</thead>
<tbody>
<tr style="background:#f0fdf4;border-bottom:1px solid #e2e8f0;">
  <td style="padding:10px 12px;"><strong>1er sept. 2026</strong></td>
  <td style="padding:10px 12px;"><strong>Reception de factures electroniques</strong></td>
  <td style="padding:10px 12px;">Toutes les entreprises assujetties a la TVA</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
  <td style="padding:10px 12px;"><strong>1er sept. 2027</strong></td>
  <td style="padding:10px 12px;"><strong>Emission et e-reporting</strong></td>
  <td style="padding:10px 12px;">Grandes entreprises (CA > 1,5 Md€) et ETI (CA > 50 M€ ou > 5 000 salaries)</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
  <td style="padding:10px 12px;"><strong>1er sept. 2028</strong></td>
  <td style="padding:10px 12px;"><strong>Emission et e-reporting</strong></td>
  <td style="padding:10px 12px;">PME (CA < 50 M€) et micro-entreprises / auto-entrepreneurs</td>
</tr>
</tbody>
</table>
</div>
<p><em>Source : Direction generale des Finances publiques (DGFiP), octobre 2026. Les echeances s\'appliquent aux operations entre entreprises assujetties a la TVA en France (B2B domestique).</em></p>

<h2>Reception obligatoire depuis septembre 2026 : etes-vous en conformite ?</h2>
<p>Si vous recevez des factures de fournisseurs assujettis a la TVA, ces derniers sont deja autorises a vous les envoyer au format electronique via leur PDP. Votre logiciel de facturation doit etre capable de les recevoir et de les lire. En pratique, les principaux logiciels du marche ont mis a jour leur interface pour afficher les factures entrantes au format Factur-X (PDF enrichi avec XML integre), le format de transition prevu pour faciliter l\'adoption.</p>
<p>Si votre solution actuelle ne gere pas encore la reception electronique, vous risquez de ne pas pouvoir traiter les factures de certains grands comptes ou administrations qui ont adopte les nouveaux formats. <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> et <a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> gerent deja la reception des formats structures.</p>

<h2>Qu\'est-ce qu\'une PDP et comment choisir la sienne ?</h2>
<p>Une <strong>Plateforme de Dematerialisation Partenaire (PDP)</strong> est un operateur prive certifie par la DGFiP qui assure la transmission des factures entre emetteurs et recepteurs, et remonte les donnees a l\'administration fiscale. Chaque entreprise choisit sa PDP librement ; il est meme possible de passer par plusieurs PDP pour differents flux.</p>
<p>Choisir sa PDP, c\'est en pratique choisir son logiciel de facturation compatible. Les criteres cles :</p>
<ul>
  <li><strong>Certification DGFiP</strong> : seules les PDP certifiees sont valables. <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> est la premiere solution grand public a avoir obtenu sa certification PDP complete. <a href="https://app.pennylane.com/partners/affiliation_labels/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> est en cours de certification finale.</li>
  <li><strong>Compatibilite avec votre ERP ou CRM</strong> : si vous utilisez deja un outil de gestion, verifiez la connexion native ou API.</li>
  <li><strong>Prix</strong> : les solutions PME varient de 7€/mois (Indy, Tiime sur plan payant) a 26€/mois et plus (Pennylane, Axonaut) selon les fonctionnalites incluses.</li>
  <li><strong>Accompagnement a la migration</strong> : certains editeurs proposent une migration guidee depuis Excel ou d\'anciens logiciels.</li>
</ul>
<p>Le <strong>Portail Public de Facturation (PPF)</strong>, gere directement par la DGFiP, est une alternative gratuite aux PDP, mais sans les fonctionnalites avancees (synchro bancaire, devis, relances) qu\'offrent les logiciels dedies. Il conviendra aux tres petites structures avec peu de flux.</p>

<h2>PME : pourquoi migrer avant l\'echeance de 2028 ?</h2>
<p>L\'echeance de septembre 2028 peut sembler lointaine, mais les entreprises qui attendront l\'urgence se heurteront a trois problemes concrets :</p>
<ul>
  <li><strong>File d\'attente chez les editeurs</strong> : en 2027-2028, les migrations seront massives. Les editeurs certifies auront des delais d\'onboarding de plusieurs semaines, comme on l\'a vu lors du passage a la Declaration Sociale Nominative en 2017.</li>
  <li><strong>Reprise de l\'historique</strong> : migrer un historique de factures depuis Excel ou un ancien logiciel prend du temps. Fait en urgence, le risque d\'erreur est eleve.</li>
  <li><strong>Formation des equipes</strong> : comptables, assistants de direction, chefs de projets - tout le monde doit comprendre le nouveau workflow. Une formation bâclee genere des factures rejetees.</li>
</ul>
<p>Les PME qui migrent en 2026-2027 beneficient en plus de 12 a 24 mois de fonctionnement en mode "bac a sable" avant que l\'obligation ne s\'applique a elles : ideal pour corriger les erreurs sans risque reglementaire.</p>

<h2>L\'e-reporting : l\'obligation soeur souvent oubliee</h2>
<p>Parallelement a la facturation electronique B2B, la reforme impose un <strong>e-reporting</strong> : la transmission automatique a la DGFiP des donnees de vos transactions <em>hors e-facturation</em> - ventes aux particuliers (B2C), ventes a l\'export, prestations a des entreprises etrangeres. L\'e-reporting s\'applique aux memes echeances que l\'e-facturation pour chaque categorie d\'entreprise.</p>
<p>Contrairement a la facture electronique qui va de vous a votre client, l\'e-reporting est un flux unilateral vers l\'administration. Les donnees requises incluent : montant HT, TVA, date, pays du client. Un logiciel certifie PDP comme <a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> genere et transmet l\'e-reporting automatiquement - vous n\'avez rien a faire manuellement.</p>

<h2>Quels formats de facture electronique sont acceptes ?</h2>
<p>Trois formats sont officiellement reconnus en France :</p>
<ul>
  <li><strong>Factur-X</strong> : un PDF lisible par l\'humain avec un fichier XML integre. C\'est le format de transition par excellence - le fournisseur envoie un PDF normal, mais enrichi d\'un XML que les logiciels lisent automatiquement. Recommande pour les PME en phase de migration.</li>
  <li><strong>UBL (Universal Business Language)</strong> : format XML pur, tres repandu en Europe du Nord. Utilise par les grands groupes et les administrations.</li>
  <li><strong>CII (Cross Industry Invoice)</strong> : standard UN/CEFACT, moins repandu mais accepte. Utilise par certains ERP industriels.</li>
</ul>
<p>Pour la grande majorite des PME, Factur-X sera le format utilise en pratique : votre logiciel le genere automatiquement, sans que vous ayez a comprendre le XML sous-jacent.</p>

<h2>Les 5 etapes pour preparer votre PME a 2027-2028</h2>
<ol>
  <li><strong>Auditez votre solution actuelle</strong> : votre logiciel de facturation est-il en cours de certification PDP ? Verifiez la feuille de route de l\'editeur. Si pas de reponse claire avant mars 2027, changez.</li>
  <li><strong>Recensez vos flux de facturation</strong> : combien de factures emises par mois, B2B/B2C/export, via quels canaux. Cet etat des lieux est indispensable pour choisir la bonne PDP.</li>
  <li><strong>Choisissez votre PDP</strong> : si vous n\'utilisez pas encore de logiciel dedie, comparez <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> (certifie, solution gratuite disponible), <a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Pennylane</a> (certification en cours, avec expert-comptable integre) et <a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> (certification en cours, oriente freelances et consultants).</li>
  <li><strong>Testez en production reelle</strong> : emettez vos premieres factures au format Factur-X des que votre logiciel le permet. Ne laissez pas la migration pour le dernier moment.</li>
  <li><strong>Formez vos equipes</strong> : comptable, assistante, responsable ADV - tout le monde doit comprendre que "envoyer un PDF par email" ne sera plus suffisant pour le B2B a partir de 2027 ou 2028 selon votre taille.</li>
</ol>

<h2>FAQ : facture electronique 2027</h2>
<p><strong>Est-ce que l\'obligation concerne aussi les micro-entrepreneurs ?</strong> Oui, mais avec une echeance plus tardive. Les micro-entrepreneurs (auto-entrepreneurs) qui facturent des entreprises assujetties a la TVA devront emettre des factures electroniques a partir du 1er septembre 2028. En revanche, ils doivent deja pouvoir recevoir des factures electroniques depuis septembre 2026. Les ventes aux particuliers ne sont pas concernees par l\'emission electronique, mais feront l\'objet de l\'e-reporting.</p>
<p><strong>Un PDF envoye par email reste-t-il valide apres 2027 ?</strong> Non, pour les transactions B2B entre entreprises assujetties a la TVA en France. A partir des echeances 2027/2028 selon votre taille, les factures devront transiter obligatoirement par une PDP ou le PPF. Un PDF envoye par email ne sera pas considere comme une facture legale pour votre acheteur, qui pourra le refuser.</p>
<p><strong>Qu\'arrive-t-il si une PME n\'est pas en conformite en septembre 2028 ?</strong> Les sanctions prevues sont celles du Code general des impots pour defaut de facturation conforme : amende de 15 euros par facture non conforme, plafonee a 15 000 euros par exercice. En cas de controle fiscal, les factures non conformes peuvent etre rejetees comme justificatif de charge (pour votre client). Le risque operationnel est encore plus important : vos clients assujettis auront le droit de refuser de payer en attendant une facture conforme.</p>
<p><strong>Le Portail Public de Facturation est-il vraiment gratuit ?</strong> Oui, le PPF est gratuit et gere par la DGFiP. Il permet d\'emettre et recevoir des factures electroniques sans abonnement. En revanche, il n\'offre pas de synchro bancaire, ni de relances automatiques, ni de suivi de CA : c\'est un portail de transmission, pas un logiciel de gestion. Pour les PME avec plus de 20-30 factures par mois, un logiciel certifie PDP sera plus efficace.</p>
<p><strong>Ma PDP peut-elle changer apres la migration ?</strong> Oui. Vous pouvez changer de PDP a tout moment, sans rupture de service : votre nouvelle PDP recupere les flux existants. Cette portabilite est une garantie importante - vous n\'etes pas "lock-in" chez un editeur. En pratique, la migration d\'une PDP a une autre prend quelques jours.</p>
<p><strong>Un logiciel certifie PDP suffit-il pour l\'e-reporting ?</strong> Oui, dans la quasi-totalite des cas. Un logiciel certifie PDP (comme Tiime ou Pennylane) genere et transmet automatiquement l\'e-reporting a la DGFiP en meme temps qu\'il traite vos factures. Vous n\'avez pas a faire de demarche supplementaire - l\'e-reporting est integre dans le flux de certification PDP.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-facturation-tpe',
    title: 'Meilleur Logiciel de Facturation pour TPE : Comparatif 2026',
    excerpt: 'Quel logiciel de facturation choisir pour une TPE ? Comparatif complet Pennylane, Axonaut, Sellsy avec prix, fonctionnalites et avis utilisateurs 2026.',
    content: `
<h1>Meilleur Logiciel de Facturation pour TPE : Comparatif 2026</h1>
<p>Pour une TPE (1 a 10 salaries), le meilleur logiciel de facturation est celui qui centralise devis, factures, paiements et relances sans multiplier les outils. En 2026, trois solutions se detachent : <strong>Pennylane</strong> (comptabilite integree), <strong>Axonaut</strong> (ERP complet CRM+facturation) et <strong>Sellsy</strong> (CRM+facturation+tresorerie). Ce comparatif vous aide a choisir selon votre taille et vos besoins.</p>

<h2>Pourquoi une TPE a des besoins specifiques en facturation ?</h2>
<p>Une TPE n'est ni un freelance ni une PME. Vous gerez des salaries, plusieurs clients, parfois plusieurs projets simultanement, et vous avez besoin d'un suivi de tresorerie serieux. Les outils pensés pour les freelances (Freebe, Tiime) sont souvent trop legers. Les ERP complets (SAP, Sage) sont surdimensionnes et trop chers. La bonne solution pour une TPE est entre les deux.</p>

<h2>Comparatif des meilleurs logiciels de facturation TPE</h2>

<h3>Pennylane : la comptabilite integree</h3>
<p>Pennylane est probablement le logiciel le plus complet pour une TPE qui veut gerer facturation ET comptabilite dans le meme outil. Il remplace votre logiciel de facturation ET votre logiciel de comptabilite.</p>
<ul>
<li><strong>Prix</strong> : a partir de 69 EUR/mois (plan Essentiel) jusqu'a 199 EUR/mois (plan Avance)</li>
<li><strong>Points forts</strong> : synchro bancaire automatique, rapprochement bancaire, bilan et liasse fiscale directement dans l'outil, interface expert-comptable incluse</li>
<li><strong>Facturation electronique</strong> : certifie PDP pour 2027, Factur-X integre</li>
<li><strong>Ideal pour</strong> : TPE de 2 a 10 salaries qui veulent reduire le temps passe avec leur expert-comptable</li>
</ul>
<p>Pennylane vise notamment a reduire de 50% le temps de comptabilite. Les devis et factures sont generes en quelques clics, puis les ecritures comptables sont automatiquement generees lors de chaque encaissement.</p>
<p><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Essayer Pennylane gratuitement</a></p>

<h3>Axonaut : l'ERP CRM pour TPE ambitieuses</h3>
<p>Axonaut est un ERP francais concu pour les TPE et PME. Il integre CRM, facturation, gestion de projets, ticketing, RH et comptabilite basique dans un seul outil. Si vous cherchez un outil tout-en-un pour piloter votre activite commerciale ET votre gestion, Axonaut est difficile a battre.</p>
<ul>
<li><strong>Prix</strong> : a partir de 99 EUR/mois pour 5 utilisateurs, puis 15 EUR/utilisateur supplementaire</li>
<li><strong>Points forts</strong> : CRM complet avec suivi des opportunites, gestion de projets integree, facturation recurrente, portail client</li>
<li><strong>Particularite</strong> : module de signature electronique integre, tres utile pour les devis</li>
<li><strong>Ideal pour</strong> : TPE avec une forte activite commerciale (beaucoup de devis, suivi des leads, projets multi-clients)</li>
</ul>
<p>Axonaut se distingue notamment par son module CRM tres complet, qui permet de suivre chaque prospect depuis la premiere prise de contact jusqu'au paiement de la facture finale.</p>
<p><a href="https://www.axonaut.com/?utm_source=facturationpro&utm_medium=affiliation" rel="nofollow sponsored">Tester Axonaut 15 jours gratuits</a></p>

<h3>Sellsy : facturation et tresorerie</h3>
<p>Sellsy est une solution francaise qui associe CRM, facturation et gestion de tresorerie. Son point fort est le tableau de bord de tresorerie en temps reel, particulierement utile pour les TPE qui veulent anticiper leurs flux de cash.</p>
<ul>
<li><strong>Prix</strong> : a partir de 29 EUR/mois (plan Starter), jusqu'a 99 EUR/mois (plan Business) par utilisateur</li>
<li><strong>Points forts</strong> : tableau de bord tresorerie en temps reel, relances automatiques des factures impayees, paiement en ligne integre</li>
<li><strong>Facturation electronique</strong> : certifie PDP, prend en charge Factur-X et les formats europeens</li>
<li><strong>Ideal pour</strong> : TPE avec des problemes d'impayes ou qui veulent piloter leur tresorerie de pres</li>
</ul>
<p><a href="https://www.sellsy.fr/?utm_source=facturationpro" rel="nofollow sponsored">Decouvrir Sellsy</a></p>

<h2>Tableau comparatif logiciels facturation TPE</h2>
<table>
<thead>
<tr><th>Logiciel</th><th>Prix/mois</th><th>CRM</th><th>Comptabilite</th><th>Fact. electronique</th><th>Ideal pour</th></tr>
</thead>
<tbody>
<tr><td>Pennylane</td><td>69 a 199 EUR</td><td>Basique</td><td>Oui (complete)</td><td>Oui (PDP)</td><td>TPE avec EC</td></tr>
<tr><td>Axonaut</td><td>99 EUR + 15/user</td><td>Complet</td><td>Basique</td><td>Oui</td><td>TPE commerciale</td></tr>
<tr><td>Sellsy</td><td>29 a 99 EUR/user</td><td>Oui</td><td>Partielle</td><td>Oui (PDP)</td><td>TPE tresorerie</td></tr>
</tbody>
</table>

<h2>Quels criteres privilegier pour choisir ?</h2>

<h3>Vous avez deja un expert-comptable</h3>
<p>Si votre EC travaille sur Pennylane, le choix est simple : prendre Pennylane vous permettra de partager l'acces directement avec lui et de diviser par deux le temps de saisie comptable. Si votre EC utilise un autre outil, Axonaut ou Sellsy exportent facilement les donnees comptables au format FEC.</p>

<h3>Votre activite est fortement commerciale</h3>
<p>Si vous gerez beaucoup de prospects, de devis et de projets en parallele, le CRM d'Axonaut vous fera gagner un temps precieux. Le tunnel commercial integre (prospect > devis > commande > facture > paiement) est l'un des meilleurs du marche pour ce prix.</p>

<h3>Les impayes sont votre principal probleme</h3>
<p>Sellsy excelle dans la gestion des relances et le suivi de tresorerie. Son module de relances automatiques envoie des rappels par email a vos clients au moment exact que vous avez programme, sans que vous ayez a y penser.</p>

<h2>Faut-il s'equiper maintenant pour la facturation electronique 2027 ?</h2>
<p>Oui. Les TPE doivent emettre leurs factures electroniquement a partir du 1er septembre 2027 (echeance actuelle). Pennylane et Sellsy sont deja certifies PDP. Axonaut est en cours de certification. Si vous changez de logiciel de toute facon, autant choisir un outil deja pret pour 2027.</p>
<p>Pour en savoir plus : <a href="/blog/facturation-electronique-2026-guide">Guide complet facturation electronique obligatoire</a> et <a href="/comparatif">Comparatif logiciels de facturation</a>.</p>

<h2>FAQ : logiciel de facturation pour TPE</h2>
<p><strong>Quel est le meilleur logiciel de facturation gratuit pour une TPE ?</strong> Il n'existe pas de logiciel gratuit vraiment complet pour les TPE. Tiime propose un plan gratuit mais il est limite aux micro-entrepreneurs. Pour une TPE avec salaries, les solutions a partir de 29 EUR/mois (Sellsy Starter) sont les moins cheres du marche.</p>
<p><strong>Pennylane est-il adapte a une TPE de 5 salaries ?</strong> Oui, Pennylane est tres bien adapte aux TPE de 2 a 20 salaries. Son plan Essentiel a 69 EUR/mois inclut plusieurs utilisateurs et couvre la majorite des besoins : facturation, synchro bancaire, notes de frais, rapprochement comptable.</p>
<p><strong>Axonaut remplace-t-il un expert-comptable ?</strong> Non. Axonaut facilite la gestion quotidienne mais ne remplace pas votre expert-comptable pour l'etablissement du bilan, la liasse fiscale et les obligations declaratives. En revanche, il reduit significativement le temps de preparation des documents pour votre EC.</p>
<p><strong>Quelle est la difference entre un logiciel de facturation TPE et PME ?</strong> Les logiciels PME (EBP, Sage 100, Cegid) sont congus pour des entreprises de 10 a 500 salaries avec des workflows valides complexes, des plans comptables personnalises et des contraintes multi-etablissements. Pour une TPE de 1 a 10 salaries, ces outils sont surdimensionnes et trop couteux (souvent 300 a 500 EUR/mois minimum).</p>
<p><strong>Un logiciel de facturation TPE inclut-il la gestion de la paie ?</strong> Non, en general. Pennylane, Axonaut et Sellsy ne gèrent pas la paie. Pour la paie de vos salaries, vous avez besoin d'un logiciel dedie (PayFit, Silae, Lucca) ou vous passez par votre expert-comptable.</p>
<p>Pour comparer les tarifs, voir le <a href="/barometre-prix">baromètre des prix des logiciels de facturation</a>.</p>
    `.trim(),
    date: '2026-11-27',
    readTime: '10 min',
    category: 'Comparatifs',
    image: '/blog/logiciel-facturation-tpe.svg',
    author: "L'equipe FacturationPro",
    tags: ['TPE', 'logiciel facturation', 'Pennylane', 'Axonaut', 'Sellsy', 'comparatif'],
  },
  {
    slug: 'shine-vs-indy-comparatif',
    title: 'Shine vs Indy : Lequel Choisir en 2026 ? Comparatif Complet',
    excerpt: 'Shine ou Indy ? Comparatif detaille des prix, fonctionnalites, comptabilite et banque pro pour freelances et auto-entrepreneurs en 2026.',
    content: `
<h1>Shine vs Indy : Lequel Choisir en 2026 ?</h1>
<p>Shine et Indy sont deux des outils les plus populaires chez les freelances francais, mais ils n'ont pas les memes priorites : <strong>Shine est d'abord une neobanque pro</strong> avec des fonctionnalites de facturation, tandis qu'<strong>Indy est d'abord un logiciel de comptabilite</strong> avec un compte bancaire en option. Ce comparatif vous aide a choisir selon votre situation.</p>

<h2>Shine vs Indy : differences essentielles</h2>
<p>Pour aller droit au but :</p>
<ul>
<li><strong>Choisissez Shine</strong> si vous voulez ouvrir un compte pro avec carte bancaire, et avez besoin de facturation simple</li>
<li><strong>Choisissez Indy</strong> si vous avez deja un compte bancaire pro et cherchez un logiciel de comptabilite pour auto-entrepreneur ou SASU/EURL, avec declaration URSSAF facilitee</li>
</ul>

<h2>Shine : la neobanque pro pour independants</h2>
<p>Shine a ete rachetee par la Societe Generale en 2020. C'est une neobanque BtoB reservee aux professionnels (freelances, auto-entrepreneurs, SASU, EURL). Elle propose un vrai compte bancaire professionnel (IBAN francais, carte Visa, virements SEPA) avec des outils de gestion integres.</p>

<h3>Ce que fait Shine</h3>
<ul>
<li><strong>Compte bancaire pro</strong> : IBAN francais, carte Visa Debit, virements et prelevements</li>
<li><strong>Facturation</strong> : creation de devis et factures depuis l'appli, paiement en ligne</li>
<li><strong>Gestion des depenses</strong> : categorisation des depenses, notes de frais</li>
<li><strong>Administratif</strong> : domiciliation, siege social, aide a la creation d'entreprise</li>
<li><strong>Assurance pro</strong> : RC Pro incluse dans certains plans</li>
</ul>

<h3>Prix Shine 2026</h3>
<ul>
<li>Plan Basic : gratuit (avec 5 virements/mois, fonctionnalites limitees)</li>
<li>Plan Pro : 9,90 EUR/mois (virements illimites, factures illimitees)</li>
<li>Plan Business : 24,90 EUR/mois (RC Pro incluse, carte premium, dedié aux SASU/EURL)</li>
</ul>
<p><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=2417" rel="nofollow sponsored">Ouvrir un compte Shine gratuitement</a></p>

<h2>Indy : le logiciel de comptabilite pour independants</h2>
<p>Indy (anciennement George) est un logiciel de comptabilite autonome pour freelances, auto-entrepreneurs et dirigeants de SASU/EURL. Son point fort est la simplification de la comptabilite et des declarations fiscales (declaration TVA, declaration IR, cotisations URSSAF).</p>

<h3>Ce que fait Indy</h3>
<ul>
<li><strong>Comptabilite automatisee</strong> : synchro bancaire, categorisation des operations, bilan comptable</li>
<li><strong>Declarations fiscales</strong> : aide a la declaration IR (2042-C-PRO), declaration TVA</li>
<li><strong>Facturation</strong> : devis et factures conformes, suivi des encaissements</li>
<li><strong>URSSAF</strong> : calcul et paiement des cotisations simplifie</li>
<li><strong>Compte bancaire en option</strong> : Indy propose un compte bancaire Indy depuis 2023, mais c'est un complementaire, pas le coeur du service</li>
</ul>

<h3>Prix Indy 2026</h3>
<ul>
<li>Plan Gratuit : 0 EUR/mois (facturation limitee, sans compta avancee)</li>
<li>Plan Solo : 9,90 EUR/mois (comptabilite complete pour micro-entrepreneur)</li>
<li>Plan Pro : 19,90 EUR/mois (SASU/EURL, bilan, liasse fiscale)</li>
</ul>
<p><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Essayer Indy 30 jours gratuits</a></p>

<h2>Comparatif Shine vs Indy : fonctionnalite par fonctionnalite</h2>
<table>
<thead>
<tr><th>Fonctionnalite</th><th>Shine</th><th>Indy</th></tr>
</thead>
<tbody>
<tr><td>Compte bancaire pro</td><td>Oui (natif)</td><td>Optionnel</td></tr>
<tr><td>Carte bancaire Visa</td><td>Oui</td><td>Optionnel</td></tr>
<tr><td>Facturation</td><td>Oui (basique)</td><td>Oui (avancee)</td></tr>
<tr><td>Comptabilite complete</td><td>Partielle</td><td>Oui (cœur du produit)</td></tr>
<tr><td>Declaration URSSAF</td><td>Non</td><td>Oui</td></tr>
<tr><td>Declaration TVA</td><td>Non</td><td>Oui</td></tr>
<tr><td>Liasse fiscale (SASU/EURL)</td><td>Non</td><td>Plan Pro uniquement</td></tr>
<tr><td>RC Pro incluse</td><td>Oui (Business)</td><td>Non</td></tr>
<tr><td>Prix d'entree</td><td>Gratuit</td><td>Gratuit</td></tr>
<tr><td>Prix plan complet</td><td>24,90 EUR/mois</td><td>19,90 EUR/mois</td></tr>
</tbody>
</table>

<h2>Peut-on utiliser Shine ET Indy ensemble ?</h2>
<p>Oui, et c'est une combinaison utilisee par de nombreux freelances. Vous ouvrez un compte Shine pour votre banque pro (IBAN, carte, virements) et vous connectez ce compte a Indy pour la comptabilite. Indy synchronise automatiquement les operations bancaires Shine et les categorise. Vous gerez vos paiements dans Shine et votre comptabilite dans Indy.</p>
<p>Cette combinaison coute environ 30 EUR/mois (Shine Pro 9,90 + Indy Solo 9,90 environ, selon les formules choisies), soit un budget raisonnable pour un freelance qui veut etre bien carre sur les deux aspects.</p>

<h2>Shine vs Indy : pour quel profil ?</h2>

<h3>Choisissez Shine si vous...</h3>
<ul>
<li>Demarrez votre activite et cherchez une banque pro simple a ouvrir</li>
<li>Avez besoin d'une carte Visa pour vos depenses professionnelles</li>
<li>Faites de la facturation simple (peu de devis complexes)</li>
<li>Etes auto-entrepreneur avec peu d'obligations comptables</li>
<li>Voulez inclure votre RC Pro dans votre abonnement</li>
</ul>

<h3>Choisissez Indy si vous...</h3>
<ul>
<li>Avez deja un compte bancaire pro (ou utilisez votre banque habituelle)</li>
<li>Voulez simplifier vos declarations fiscales et URSSAF</li>
<li>Etes en SASU ou EURL et avez besoin d'un bilan annuel</li>
<li>Cherchez a reduire votre dependance a un expert-comptable</li>
<li>Avez besoin d'une vue complete de votre comptabilite</li>
</ul>

<h2>Alternatives a Shine et Indy</h2>
<p>Si ni Shine ni Indy ne correspondent tout a fait a votre besoin, d'autres options meritent d'etre considerees :</p>
<ul>
<li><a href="/blog/pennylane-avis-test-complet">Pennylane</a> : plus complet qu'Indy pour les SASU/EURL, avec expert-comptable integre</li>
<li><a href="/blog/tiime-avis-test-complet">Tiime</a> : plan gratuit permanent pour micro-entrepreneurs, tres simple</li>
<li><a href="/blog/finom-avis-test-complet">Finom</a> : neobanque avec cashback 3% sur les depenses pro, alternative a Shine</li>
<li><a href="/comparatif">Voir tous les logiciels compares</a></li>
</ul>

<h2>FAQ : Shine vs Indy</h2>
<p><strong>Shine ou Indy pour un auto-entrepreneur ?</strong> Si vous avez besoin d'un compte bancaire pro, commencez par Shine (plan gratuit ou Pro a 9,90 EUR/mois). Si vous avez deja un compte et cherchez a simplifier vos declarations, Indy Solo a 9,90 EUR/mois est plus adapte.</p>
<p><strong>Indy remplace-t-il un expert-comptable ?</strong> Pour un auto-entrepreneur, oui en grande partie. Pour une SASU ou EURL, Indy Pro peut generer le bilan et la liasse fiscale, mais beaucoup d'entrepreneurs preferent quand meme valider avec un EC pour le premier exercice.</p>
<p><strong>Shine est-il une vraie banque ?</strong> Shine dispose d'un agrément d'etablissement de paiement (pas de banque au sens strict). Vos depots sont garantis par le Fonds de Garantie des Depots et de Resolution (FGDR) jusqu'a 100 000 EUR, comme une banque classique.</p>
<p><strong>Peut-on changer de Shine pour Indy facilement ?</strong> Si vous voulez changer de banque, Shine permet de telecharger vos releves. Indy peut etre utilise avec n'importe quel compte bancaire et se connecte via Open Banking a la plupart des banques francaises (Shine incluse).</p>
<p><strong>Indy est-il compatible avec la facturation electronique 2027 ?</strong> Indy a annonce son integration de la facturation electronique au format Factur-X. La certification PDP est en cours. Verifiez la feuille de route sur le site Indy pour les dernieres mises a jour.</p>
<p>Le <a href="/comparatif/shine-vs-indy">comparatif Shine contre Indy</a> présente les tarifs et fonctions côte à côte.</p>
    `.trim(),
    date: '2026-11-27',
    readTime: '9 min',
    category: 'Comparatifs',
    image: '/blog/shine-vs-indy-comparatif.svg',
    author: "L'equipe FacturationPro",
    tags: ['Shine', 'Indy', 'comparatif', 'neobanque', 'freelance', 'auto-entrepreneur'],
  },
  {
    slug: 'logiciel-facturation-artisan-batiment',
    title: 'Meilleur Logiciel de Facturation pour Artisan du Batiment : Comparatif 2026',
    excerpt: 'Peintre, macon, charpentier, menuisier, electricien : quel logiciel de facturation choisir ? Comparatif 2026 avec prix, fonctionnalites devis-chantier et avis.',
    content: `
<h1>Meilleur Logiciel de Facturation pour Artisan du Batiment : Comparatif 2026</h1>
<p>Un peintre, un macon ou un charpentier n'a pas les memes besoins qu'un consultant freelance en matiere de facturation. Vous avez besoin de devis chantiers detailles, de facturation a l'avancement, de gestion des sous-traitants et souvent de photos jointes aux rapports de chantier. Ce comparatif presente les meilleures solutions pour artisans du batiment en 2026.</p>

<h2>Quel logiciel de facturation pour artisan du batiment ?</h2>
<p>Pour un artisan du batiment, le logiciel ideal doit gerer : creation de devis professionnels avec bibliotheque de prestations, acomptes et facturation a l'avancement, suivi de chantier, relances clients, et conformite a la facturation electronique obligatoire a partir de 2027. Les solutions les plus adaptees sont <strong>Axonaut</strong>, <strong>Pennylane</strong> et des logiciels specialises batiment comme Obat ou Bati-X.</p>

<h2>Les besoins specifiques d'un artisan du batiment</h2>
<ul>
<li><strong>Devis detailles</strong> : lignes de prestation par corps de metier, fournitures, main d'oeuvre</li>
<li><strong>Situations de travaux</strong> : facturation progressive sur un chantier long (acompte, situation 1, situation 2, solde)</li>
<li><strong>Retenue de garantie</strong> : 5% retenu par le client pendant 1 an apres la reception</li>
<li><strong>Sous-traitants</strong> : gestion des contrats de sous-traitance et des cautions</li>
<li><strong>Attestations fiscales</strong> : fourniture de l'attestation de vigilance URSSAF obligatoire</li>
<li><strong>Photos et PV de reception</strong> : joindre des documents aux factures</li>
</ul>

<h2>Comparatif des meilleurs logiciels pour artisans du batiment</h2>

<h3>Axonaut : le plus complet pour les artisans en croissance</h3>
<p>Axonaut est un ERP francais qui s'est impose comme l'une des meilleures solutions pour les artisans et TPE du batiment. Il centralise CRM, devis, facturation, gestion de projets et RH.</p>
<ul>
<li><strong>Prix</strong> : a partir de 99 EUR/mois pour 5 utilisateurs</li>
<li><strong>Devis</strong> : creation rapide avec catalogue de prestations personnalisable, envoi pour signature electronique</li>
<li><strong>Facturation d'avancement</strong> : situations de travaux et factures d'acompte</li>
<li><strong>Gestion de projets</strong> : suivi des chantiers avec planning et affectation des equipes</li>
<li><strong>Points forts</strong> : signature electronique integree sur les devis, tres bon rapport fonctionnalites/prix</li>
<li><strong>Limitation</strong> : pas de bibliotheque de prestations aussi specialisee batiment que les logiciels dedies</li>
</ul>
<p>Pour un artisan qui commence a avoir une equipe de 2 a 10 compagnons et plusieurs chantiers simultanement, Axonaut est probablement le meilleur rapport qualite-prix du marche.</p>
<p><a href="https://www.axonaut.com/?utm_source=facturationpro&utm_medium=affiliation" rel="nofollow sponsored">Tester Axonaut 15 jours gratuits</a></p>

<h3>Pennylane : pour l'artisan qui veut simplifier sa comptabilite</h3>
<p>Pennylane est moins specialise batiment qu'Axonaut, mais il excelle si votre priorite est de simplifier votre comptabilite et vos relations avec votre expert-comptable. De nombreux artisans l'utilisent en complement de leur logiciel de devis batiment.</p>
<ul>
<li><strong>Prix</strong> : a partir de 69 EUR/mois</li>
<li><strong>Points forts</strong> : synchro bancaire automatique, notes de frais avec photo des tickets, bilan comptable automatise</li>
<li><strong>Limitation</strong> : devis batiment moins specifiques que les outils dedies, pas de gestion des situations de travaux avancee</li>
<li><strong>Ideal pour</strong> : artisans qui travaillent avec un EC et veulent reduire le temps de comptabilite</li>
</ul>
<p><a href="https://app.pennylane.com/partners/affiliation_links/1a9a9c8e-7ee5-432e-9524-61b2ea91d2b3" rel="nofollow sponsored">Essayer Pennylane gratuitement</a></p>

<h3>Obat : le specialiste du devis batiment</h3>
<p>Obat est un logiciel specialise dans les devis et factures pour le batiment. Il propose une bibliotheque de prestations pre-remplie par corps de metier (peinture, maconnerie, charpente, electricite...) et des fonctionnalites specifiques au secteur.</p>
<ul>
<li><strong>Prix</strong> : a partir de 39 EUR/mois (plan Starter), 79 EUR/mois (plan Pro)</li>
<li><strong>Points forts</strong> : bibliotheque de prestations batiment tres complete, factures de situations, retenue de garantie automatique</li>
<li><strong>Limitation</strong> : moins complet sur la partie comptabilite et CRM</li>
<li><strong>Ideal pour</strong> : artisans qui font beaucoup de devis complexes et veulent un outil oriente metier batiment</li>
</ul>

<h2>Quel logiciel selon votre corps de metier ?</h2>

<h3>Peintre en batiment</h3>
<p>Un peintre a besoin de devis avec quatres postes principaux : preparation des supports, fournitures (peintures, enduits), main d'oeuvre, et finitions. Les devis peuvent etre importants (plusieurs milliers d'euros). La signature electronique accelere la validation. Axonaut ou Obat sont adaptes.</p>

<h3>Macon et gros oeuvre</h3>
<p>Les chantiers de maconnerie sont souvent longs et necessitent une facturation par situations. La gestion des sous-traitants (ferrailleur, coffreur...) est souvent necessaire. Axonaut gere bien cela avec son module de gestion de projet.</p>

<h3>Charpentier et menuisier</h3>
<p>Les charpentiers et menuisiers ont des devis avec beaucoup de lignes de fournitures (essences de bois, quincaillerie) et de prestations. Une bibliotheque de prestations bien fournie est essentielle. Obat est particulierement adapte pour ces metiers.</p>

<h3>Electricien et plombier</h3>
<p>Les artisans en installation (electricite, plomberie, chauffage) ont des chantiers de tailles variables, de la petite intervention a la maison complete. Ils ont besoin d'un outil qui gere aussi bien la petite facture express que le gros devis. Axonaut convient bien pour les artisans ayant plusieurs equipes.</p>

<h2>Facturation electronique obligatoire pour les artisans du batiment</h2>
<p>Tous les artisans du batiment sont concernes par la reforme de la facturation electronique :</p>
<ul>
<li><strong>Septembre 2026</strong> : obligation de pouvoir recevoir des factures electroniques (si vous sous-traitez, vos donneurs d'ordre vous enverront des factures electroniques)</li>
<li><strong>Septembre 2027</strong> : obligation d'emettre des factures electroniques pour les grandes entreprises et ETI</li>
<li><strong>Septembre 2028</strong> : obligation pour les PME, TPE et micro-entrepreneurs</li>
</ul>
<p>Axonaut et Pennylane sont en cours de certification PDP. Verifiez que votre logiciel actuel a une feuille de route claire pour 2027. Voir aussi : <a href="/blog/facturation-electronique-auto-entrepreneur-2027">facturation electronique pour auto-entrepreneur 2027</a>.</p>

<h2>Comment choisir son logiciel de facturation artisan ?</h2>
<ol>
<li><strong>Evaluez le volume de devis</strong> : moins de 20 devis/an = outil simple suffit ; plus de 50 devis/an = outil avec bibliotheque de prestations indispensable</li>
<li><strong>Verifiez la gestion des situations</strong> : si vous faites des chantiers de plus de 3 mois, la facturation d'avancement est un critere cle</li>
<li><strong>Pensez a la comptabilite</strong> : certains logiciels (Pennylane) integrent vraiment la compta ; d'autres necessitent un export vers votre EC</li>
<li><strong>Testez avant de vous engager</strong> : tous les outils cites proposent des essais gratuits de 14 a 30 jours</li>
</ol>
<p>Pour un comparatif plus large de tous les logiciels de facturation, consultez notre <a href="/comparatif">comparatif logiciels de facturation</a> et notre <a href="/guide">guide complet</a>.</p>

<h2>FAQ : logiciel de facturation artisan du batiment</h2>
<p><strong>Quel logiciel de facturation pour un peintre en batiment ?</strong> Obat est tres bien adapte aux peintres avec sa bibliotheque de prestations pre-remplie. Axonaut convient si vous avez une equipe et souhaitez gerer planning et CRM. Pennylane est ideal si votre priorite est la simplification comptable.</p>
<p><strong>Un auto-entrepreneur du batiment a-t-il besoin d'un logiciel de facturation specifique ?</strong> Un auto-entrepreneur peut commencer avec un outil simple comme Tiime (gratuit) ou Freebe. Mais si vous faites des devis detailles et des chantiers, un outil avec bibliotheque de prestations (Obat, Axonaut) vous fera gagner beaucoup de temps.</p>
<p><strong>Comment facturer des situations de travaux avec un logiciel ?</strong> Dans Axonaut, vous creez un projet lie a un devis signe, puis vous generez des "situations" (factures partielles) au fur et a mesure de l'avancement. Le logiciel calcule automatiquement le reste a facturer et applique la retenue de garantie.</p>
<p><strong>Un logiciel de facturation artisan est-il deductible des impots ?</strong> Oui, l'abonnement a un logiciel de facturation est une charge professionnelle deductible du resultat imposable, que vous soyez en micro-entreprise (via l'abattement forfaitaire), en SASU ou en EURL.</p>
<p><strong>Faut-il un logiciel certifie pour les artisans du batiment ?</strong> Depuis 2018, les logiciels de caisse et de facturation doivent respecter les conditions de securite, d'inalterable, de conservation et d'archivage (criteres SICA) pour les assujettis a la TVA. Les logiciels cites (Axonaut, Pennylane) respectent ces criteres.</p>
    `.trim(),
    date: '2026-11-27',
    readTime: '11 min',
    category: 'Logiciels',
    image: '/blog/logiciel-facturation-artisan-batiment.svg',
    author: "L'equipe FacturationPro",
    tags: ['artisan', 'batiment', 'logiciel facturation', 'peintre', 'macon', 'charpentier', 'Axonaut'],
  },

  // ============================================================
  // ARTICLE A6 : logiciel-facturation-auto-entrepreneur-gratuit
  // Requete : logiciel facturation auto-entrepreneur gratuit
  // Volume estime : 2 000-4 000 / mois
  // ============================================================
  {
    slug: 'logiciel-facturation-auto-entrepreneur-gratuit',
    title: 'Logiciel de facturation gratuit pour auto-entrepreneur : ce qui existe vraiment (2026)',
    metaTitle: 'Logiciel de facturation gratuit pour auto-entrepreneur 2026 : comparatif complet',
    metaDescription: 'Quels logiciels de facturation sont vraiment gratuits pour les auto-entrepreneurs en 2026 ? Tiime, Freebe Free, outils en ligne : comparatif honnete des limites et alternatives payantes a 7 EUR/mois.',
    excerpt: 'Tiime, Freebe, Indy, outils en ligne gratuits : on fait le tour de ce qui est reellement gratuit pour un auto-entrepreneur en 2026, et ce que ca ne couvre pas (e-facturation 2027, synchro bancaire, alertes TVA).',
    date: '2026-12-01',
    readTime: 12,
    category: 'Logiciels',
    keywords: ['logiciel facturation auto entrepreneur gratuit', 'facturation gratuite auto entrepreneur', 'tiime gratuit auto entrepreneur', 'outil facturation gratuit freelance', 'facturation en ligne gratuite'],
    image: '/blog/logiciel-facturation-auto-entrepreneur-gratuit.svg',
    author: "L'equipe FacturationPro",
    tags: ['gratuit', 'auto-entrepreneur', 'micro-entrepreneur', 'Tiime', 'facturation'],
    content: `
<h2>Un logiciel de facturation vraiment gratuit pour auto-entrepreneur : ca existe ?</h2>
<p>La reponse courte : oui, mais avec des limites importantes. En 2026, quelques logiciels proposent une offre gratuite utilisable pour une micro-entreprise peu active. La vraie question n'est pas "gratuit ou pas ?" mais "gratuit jusqu'ou ?" : e-facturation obligatoire en 2027, synchronisation bancaire, alertes de seuil TVA et rappels URSSAF sont rarement inclus dans les offres gratuites.</p>
<p>Ce guide fait le tour honnete de ce qui existe, ce que ca couvre reellement, et quand ca vaut la peine de passer a un outil payant (souvent des 7 EUR/mois).</p>

<h2>Tiime AE : la meilleure option gratuite pour les debutants</h2>
<p><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> propose une offre gratuite permanente, appele Tiime AE, specifiquement orientee micro-entreprises et auto-entrepreneurs. C'est l'outil gratuit le plus complet du marche francais en 2026.</p>
<p><strong>Ce que Tiime gratuit couvre reellement :</strong></p>
<ul>
<li>Creation et envoi de factures conformes (mentions obligatoires automatiques, numerotation chronologique)</li>
<li>Devis et conversion en facture en un clic</li>
<li>Suivi des encaissements et des impayes</li>
<li>Application mobile iOS et Android tres bien notee (4,5/5 sur les stores)</li>
<li>Archivage legale des factures (10 ans, obligation fiscale)</li>
<li>Export PDF et envoi par mail depuis l'app</li>
</ul>
<p><strong>Ce que Tiime gratuit ne couvre pas :</strong></p>
<ul>
<li>La synchronisation bancaire automatique (disponible a partir de Tiime Account, payant)</li>
<li>Les alertes de depassement du seuil TVA en temps reel</li>
<li>Les declarations URSSAF pre-remplies (disponibles avec Tiime Account)</li>
<li>La facturation electronique certifiee pour 2027 (en cours de roadmap)</li>
<li>Le suivi de temps par projet</li>
<li>Les notes de frais et remboursements</li>
</ul>
<p><strong>Pour qui Tiime gratuit est adapte :</strong> un auto-entrepreneur qui demarre, avec moins de 20 clients par an et qui gere sa comptabilite manuellement. Des que l'activite monte, les gains de temps de la version payante (12 EUR/mois) justifient largement l'investissement.</p>

<h2>Indy : version gratuite limitee mais bon point de depart</h2>
<p><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> propose une offre d'essai gratuit de 30 jours, puis son plan le plus bas demarre a 7 EUR/mois. Il n'existe pas de version gratuite permanente d'Indy, contrairement a ce qu'on peut lire. L'essai gratuit couvre toutes les fonctionnalites du plan Pro pendant 30 jours, ce qui permet de bien evaluer l'outil.</p>
<p>Apres 30 jours, sans abonnement, l'acces est bloque. Les factures restent archivees mais non editables.</p>
<p><strong>Pourquoi l'essai Indy vaut quand meme le coup :</strong></p>
<ul>
<li>30 jours pour tester la synchro bancaire la plus rapide du marche (Open Banking)</li>
<li>Alertes de seuil TVA en temps reel (37 500 EUR pour les services en 2026)</li>
<li>Rappels de declaration URSSAF avec montant calcule automatiquement</li>
<li>Application mobile complete iOS/Android</li>
</ul>
<p>Si vous hesitez sur un outil payant, l'essai Indy 30 jours gratuit est probablement le meilleur test disponible sur le marche.</p>

<h2>Freebe : version gratuite limitee a 3 factures par mois</h2>
<p><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> a eu une offre gratuite par le passe, mais en 2026 l'offre d'entree est son plan Starter a 9 EUR/mois avec un essai gratuit 30 jours. Certains articles anciens mentionnent encore une limitation a 3 factures/mois, qui correspond a une offre abandonnee.</p>
<p>La bonne nouvelle : l'essai gratuit 30 jours de Freebe ne necessite pas de carte bancaire, ce qui en fait un test sans risque.</p>

<h2>Outils en ligne gratuits : attention aux fausses bonnes idees</h2>
<p>Il existe des generateurs de factures gratuits en ligne (Zervant, Invoice Ninja, Facture.net). Voici ce qu'il faut savoir avant de les utiliser :</p>
<ul>
<li><strong>Conformite limitee :</strong> certains n'incluent pas automatiquement toutes les mentions obligatoires pour une micro-entreprise francaise (mention de franchise TVA, SIRET, penalites de retard). Une facture non conforme expose a une amende</li>
<li><strong>Archivage incertain :</strong> l'obligation d'archivage sur 10 ans impose un stockage fiable. Si le service ferme ou si vous perdez votre acces, vous etes en infraction</li>
<li><strong>Incompatibilite e-facturation 2027 :</strong> ces outils ne sont pas positionnes pour obtenir la certification PDP/OD requise pour l'obligation d'emission de septembre 2027</li>
<li><strong>Export comptable inexistant :</strong> si vous travaillez avec un expert-comptable, l'absence d'export FEC standardise fait perdre du temps (et de l'argent en honoraires) a la cloture</li>
</ul>
<p>Pour une activite serieuse, meme debutante, les outils gratuits en ligne presentent plus de risques que d'economies.</p>

<h2>Facture.net et Henrri : les solutions gratuites grand public</h2>
<p>Facture.net (rachete par Henrri) est l'outil gratuit le plus connu en France pour la facturation independante. Il couvre la creation de factures basiques et le suivi des encaissements. Les limites sont reelles : pas de synchro bancaire, pas d'alertes TVA, pas de certification e-facturation, interface datable.</p>
<p>Henrri (l'outil integre a Facture.net) a ete rachete par Tiime en 2024. Les deux bases ont ete fusionnees progressivement. Si vous utilisez encore Henrri/Facture.net, la migration vers Tiime AE est recommandee car l'outil sera progressivement deprecie.</p>

<h2>L'alternative : 7 EUR/mois pour tout couvrir</h2>
<p>Pour mettre les choses en perspective : le plan Solo d'<a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> a 7 EUR/mois represente moins d'une heure de travail pour la quasi-totalite des auto-entrepreneurs. Ce que ca apporte en plus d'un outil gratuit :</p>
<ul>
<li>Synchronisation bancaire automatique : economise 30 a 60 minutes par mois de rapprochement manuel</li>
<li>Alertes TVA en temps reel : evite le depassement de seuil non detecte (et les regularisations fiscales associees)</li>
<li>Rappels URSSAF automatiques avec montant calcule : elimine les risques d'oubli et les majorations (5 a 10% du montant)</li>
<li>Conformite e-facturation 2027 : vous n'avez pas a migrer en urgence l'an prochain</li>
</ul>
<p>Pour la tres grande majorite des auto-entrepreneurs actifs, le passage a 7 EUR/mois se rembourse au premier rappel URSSAF evite ou a la premiere heure de rapprochement bancaire economisee.</p>

<h2>Comparatif synthese : gratuit vs payant</h2>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Outil</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Prix</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Synchro bancaire</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Alertes TVA/URSSAF</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">E-fact. 2027</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Pour qui</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Tiime AE</strong></td>
<td style="padding:10px 12px;">Gratuit</td>
<td style="padding:10px 12px;">Non (payant)</td>
<td style="padding:10px 12px;">Non</td>
<td style="padding:10px 12px;">En cours</td>
<td style="padding:10px 12px;">Debutant, peu de factures</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Indy Solo</strong></td>
<td style="padding:10px 12px;">7 EUR/mois</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">En cours</td>
<td style="padding:10px 12px;">Auto-entrepreneur actif</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Freebe Starter</strong></td>
<td style="padding:10px 12px;">9 EUR/mois</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Partiel</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Freelance SASU/EURL</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Facture.net/Henrri</strong></td>
<td style="padding:10px 12px;">Gratuit</td>
<td style="padding:10px 12px;">Non</td>
<td style="padding:10px 12px;">Non</td>
<td style="padding:10px 12px;">Non</td>
<td style="padding:10px 12px;">Usage tres ponctuel uniquement</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Pennylane</strong></td>
<td style="padding:10px 12px;">26 EUR/mois</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Certifie</td>
<td style="padding:10px 12px;">Avec expert-comptable</td>
</tr>
</tbody>
</table>
</div>

<h2>Notre recommandation par profil</h2>
<ul>
<li><strong>Auto-entrepreneur qui demarre, moins de 10 factures par an :</strong> Tiime AE gratuit est suffisant pour commencer. Passez a Tiime Account (12 EUR/mois) quand l'activite devient reguliere.</li>
<li><strong>Auto-entrepreneur actif avec synchro bancaire necessaire :</strong> Indy a 7 EUR/mois est le meilleur rapport qualite/prix, sans hesitation.</li>
<li><strong>Freelance en SASU ou EURL :</strong> Freebe a 9 EUR/mois ou Pennylane selon si vous avez un expert-comptable.</li>
<li><strong>TPE avec salaries et CRM :</strong> Axonaut ou Sellsy, qui depassent le scope "gratuit" mais couvrent vraiment le besoin.</li>
</ul>
<p>Pour une comparaison complete de tous les logiciels, consultez notre <a href="/comparatif">comparatif logiciels de facturation 2026</a> ou notre <a href="/blog/logiciel-facturation-auto-entrepreneur">guide complet pour auto-entrepreneur</a>.</p>

<h2>FAQ : logiciel de facturation gratuit auto-entrepreneur</h2>
<p><strong>Tiime est-il vraiment gratuit pour les auto-entrepreneurs ?</strong> Oui, Tiime AE est gratuit de facon permanente pour les micro-entrepreneurs. Les fonctionnalites avancees (synchro bancaire, declarations URSSAF, e-facturation) sont dans les plans payants a partir de 12 EUR/mois.</p>
<p><strong>Un logiciel gratuit est-il suffisant pour etre conforme en 2026 ?</strong> Tiime AE couvre les mentions obligatoires et l'archivage legal. En revanche, l'obligation d'emission de factures electroniques prevue pour 2027 necessite un outil certifie que les solutions gratuites actuelles ne couvrent pas encore.</p>
<p><strong>Peut-on utiliser Excel ou Word pour facturer en tant qu'auto-entrepreneur ?</strong> Techniquement oui, mais c'est risque : il est facile d'oublier une mention obligatoire, de faire une erreur de numerotation ou de ne pas archiver correctement. Les outils dedies automatisent tout ca pour quelques euros par mois.</p>
<p><strong>Indy a-t-il une version gratuite ?</strong> Indy propose un essai gratuit de 30 jours couvrant toutes les fonctionnalites. Il n'existe pas de plan Indy gratuit permanent apres cet essai.</p>
<p><strong>Quel outil gratuit pour faire une premiere facture rapidement ?</strong> Tiime AE permet de creer une premiere facture conforme en moins de 5 minutes, sans inscription fastidieuse ni carte bancaire.</p>
<p>Les prix des offres payantes, relevés sur les sites des éditeurs : <a href="/barometre-prix">baromètre des prix des logiciels de facturation</a>.</p>
    `.trim(),
  },

  // ============================================================
  // ARTICLE A7 : facture-avoir-comment-faire
  // Requete : facture avoir comment faire
  // Volume estime : ~1 000 / mois
  // ============================================================
  {
    slug: 'facture-avoir-comment-faire',
    title: "Facture d'avoir : comment faire, que doit-elle contenir et quand l'emettre ? (guide 2026)",
    metaTitle: "Facture d'avoir : comment faire et mentions obligatoires 2026",
    metaDescription: "Comment rediger une facture d'avoir conforme en 2026 : mentions obligatoires, cas d'utilisation (remboursement, remise, correction), modele gratuit et logiciels qui l'automatisent.",
    excerpt: "Remboursement d'un client, correction d'erreur ou remise commerciale : la facture d'avoir est obligatoire dans plusieurs situations. Guide complet sur quand l'emettre, ce qu'elle doit contenir et comment la creer rapidement.",
    date: '2026-12-01',
    readTime: 10,
    category: 'Guides',
    keywords: ["facture avoir comment faire", "note de credit", "avoir facture freelance", "modele facture avoir", "remboursement facture auto entrepreneur"],
    image: '/blog/facture-avoir-comment-faire.svg',
    author: "L'equipe FacturationPro",
    tags: ['avoir', 'facture', 'remboursement', 'mentions obligatoires', 'auto-entrepreneur'],
    content: `
<h2>Qu'est-ce qu'une facture d'avoir ?</h2>
<p>Une facture d'avoir (ou note de credit) est un document comptable qui annule ou reduit partiellement une facture precedemment emise. C'est en quelque sorte le "contraire" d'une facture : au lieu de reclamer un paiement, vous reconnaissez une dette vis-a-vis de votre client (montant a rembourser, credit commercial, correction d'erreur).</p>
<p>L'avoir est obligatoire dans plusieurs situations : on ne peut pas modifier ou annuler une facture deja emise. La seule facon legale de corriger une facture, d'accorder une remise apres facturation ou de rembourser un client est d'emettre un avoir.</p>

<h2>Dans quels cas doit-on emettre une facture d'avoir ?</h2>
<ul>
<li><strong>Remboursement total ou partiel :</strong> votre client retourne une marchandise, annule une prestation ou demande un remboursement partiel suite a un litige. L'avoir annule la facture initiale (totalement ou en partie) avant le remboursement.</li>
<li><strong>Correction d'une erreur sur une facture :</strong> montant errone, mauvaise designation, taux de TVA incorrect. Vous ne pouvez pas modifier une facture envoyee : vous emettez un avoir pour l'annuler, puis une nouvelle facture correcte.</li>
<li><strong>Remise commerciale accordee apres facturation :</strong> vous accordez un geste commercial a un bon client apres l'envoi de la facture. L'avoir formalise cette remise de facon comptable.</li>
<li><strong>Annulation totale d'une commande non livree :</strong> la prestation n'a pas eu lieu et une facture avait ete emise (facture d'acompte par exemple). L'avoir annule l'acompte.</li>
<li><strong>Fin de contrat et regularisation :</strong> lors de la cloture d'un contrat, si un trop-percu a ete facture, l'avoir regularise la situation avant le solde final.</li>
</ul>

<h2>Les mentions obligatoires d'une facture d'avoir en 2026</h2>
<p>Une facture d'avoir est un document fiscal au meme titre qu'une facture. Elle doit contenir :</p>
<ul>
<li><strong>La mention "AVOIR" ou "NOTE DE CREDIT"</strong> de facon explicite en titre du document</li>
<li><strong>Un numero unique et chronologique</strong> dans une sequence d'avoirs (exemple : AV-2026-001), separee de la numerotation des factures</li>
<li><strong>La date d'emission de l'avoir</strong></li>
<li><strong>Vos coordonnees completes :</strong> nom/raison sociale, adresse, SIRET, forme juridique</li>
<li><strong>Les coordonnees de votre client</strong></li>
<li><strong>La reference a la facture initiale :</strong> numero et date de la facture que l'avoir annule ou corrige (mention obligatoire pour le rapprochement comptable)</li>
<li><strong>Le detail des lignes :</strong> designation de la prestation ou du bien, quantite, prix unitaire HT, taux de TVA, montant TTC. Les montants sont en negatif si l'avoir annule une facture</li>
<li><strong>Le montant total HT, la TVA et le total TTC</strong> (en valeur negative ou comme credit)</li>
<li><strong>Les modalites de remboursement :</strong> credit sur prochaine facture, virement, etc.</li>
</ul>
<p>Pour un auto-entrepreneur sous le regime de la franchise de TVA (article 293 B du CGI), la TVA n'apparait pas sur l'avoir, comme elle n'apparait pas sur les factures.</p>

<h2>Comment rediger une facture d'avoir : le modele etape par etape</h2>

<h3>Etape 1 : identifiez la facture a corriger</h3>
<p>Notez le numero, la date et le montant de la facture initiale. L'avoir doit y faire reference explicitement (exemple : "Avoir sur facture FAC-2026-042 du 15 novembre 2026").</p>

<h3>Etape 2 : determinez le type d'avoir</h3>
<ul>
<li><strong>Avoir total :</strong> annule completement la facture initiale. Le montant de l'avoir est egal au montant TTC de la facture.</li>
<li><strong>Avoir partiel :</strong> corrige une ligne ou reduit le montant. Par exemple, si vous remboursez 20% du montant suite a un retard, l'avoir porte sur 20% du total.</li>
</ul>

<h3>Etape 3 : renseignez les informations obligatoires</h3>
<p>Creez un document avec le titre "AVOIR" ou "NOTE DE CREDIT", en reprenant toutes les mentions obligatoires listees ci-dessus. Les montants sont generalement presentes en positif dans un avoir (c'est un credit en faveur du client), la nature du document etant explicite par le titre.</p>

<h3>Etape 4 : precisez les modalites</h3>
<p>Indiquez clairement si le credit sera : impute sur une prochaine facture (souvent appele "credit note"), rembourse par virement (indiquez alors votre IBAN), ou deduit d'une facture en cours.</p>

<h3>Etape 5 : transmettez et conservez</h3>
<p>Envoyez l'avoir a votre client par les memes canaux que vos factures. Archivez-le avec vos documents comptables (obligation de 10 ans). En comptabilite, l'avoir genere une ecriture qui annule en tout ou partie la facture initiale.</p>

<h2>Exemple de facture d'avoir</h2>
<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;font-size:14px;margin:20px 0;">
<p style="text-align:center;font-size:18px;font-weight:bold;margin-bottom:20px;">AVOIR N AV-2026-001</p>
<p><strong>Emetteur :</strong> Marie Dupont - Consultante Independante<br>
12 rue des Arts, 75003 Paris<br>
SIRET : 123 456 789 00012<br>
Micro-entreprise - TVA non applicable (art. 293 B du CGI)</p>
<p><strong>Client :</strong> Societe Exemple SAS<br>
8 avenue de la Republique, 69001 Lyon<br>
SIRET : 987 654 321 00034</p>
<p><strong>Date :</strong> 1er decembre 2026<br>
<strong>Avoir sur facture :</strong> FAC-2026-042 du 15 novembre 2026</p>
<p><strong>Motif :</strong> Annulation partielle - Prestation reduite de 2 jours a 1 jour suite a modification de scope client</p>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;margin-top:15px;">
<thead>
<tr style="background:#e2e8f0;">
<th style="padding:8px 10px;text-align:left;">Designation</th>
<th style="padding:8px 10px;text-align:right;">Quantite</th>
<th style="padding:8px 10px;text-align:right;">Prix unitaire HT</th>
<th style="padding:8px 10px;text-align:right;">Montant HT</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding:8px 10px;">Conseil en strategie digitale - journee</td>
<td style="padding:8px 10px;text-align:right;">1</td>
<td style="padding:8px 10px;text-align:right;">600,00 EUR</td>
<td style="padding:8px 10px;text-align:right;">600,00 EUR</td>
</tr>
</tbody>
</table>
</div>
<p style="margin-top:15px;"><strong>Total avoir : 600,00 EUR (TVA non applicable)</strong></p>
<p><strong>Modalites :</strong> Credit impute sur prochaine facture ou remboursement par virement sur demande.</p>
</div>

<h2>Les logiciels qui automatisent les avoirs</h2>
<p>Creer un avoir manuellement est fastidieux et source d'erreurs (oubli de reference a la facture initiale, mauvaise numerotation). Les bons logiciels de facturation permettent de generer un avoir en deux clics depuis la facture initiale.</p>
<ul>
<li><strong><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> :</strong> generation d'avoir directement depuis la facture initiale, numerotation automatique, envoi par email. Ideal pour micro-entrepreneurs actifs (a partir de 7 EUR/mois).</li>
<li><strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> :</strong> gestion complete des avoirs avec suivi comptable integre. Particulierement bien fait pour les freelances en SASU/EURL (a partir de 9 EUR/mois).</li>
<li><strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> :</strong> gestion avancee des avoirs avec rapprochement comptable automatique. Recommande si vous avez un expert-comptable.</li>
<li><strong><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> :</strong> disponible dans les plans payants (Account), pas dans la version gratuite.</li>
</ul>

<h2>Avoir et TVA : ce qu'il faut savoir</h2>
<p>Si vous etes assujetti a la TVA (au-dessus des seuils de franchise), la facture d'avoir doit faire apparaitre la TVA correspondante. Elle va generer une ecriture de regularisation dans votre declaration de TVA :</p>
<ul>
<li>Si votre client a deja deduit la TVA sur la facture initiale, l'avoir annule cette deduction (il devra la reverser ou la reduire dans sa prochaine declaration)</li>
<li>Si vous avez deja collecte la TVA sur cette facture, vous pouvez la recuperer sur votre prochaine declaration</li>
</ul>
<p>Pour les micro-entrepreneurs sous franchise TVA, la question ne se pose pas : ni les factures ni les avoirs ne font apparaitre de TVA.</p>

<h2>Questions frequentes sur les factures d'avoir</h2>
<p><strong>Peut-on modifier une facture apres l'avoir envoyee ?</strong> Non, une facture emise ne peut pas etre modifiee. La seule facon legale de corriger une facture est d'emettre un avoir qui l'annule, puis de creer une nouvelle facture correcte.</p>
<p><strong>Un avoir doit-il etre signe ?</strong> Non, un avoir n'a pas d'obligation de signature en France. Cependant, pour les litiges importants, une confirmation ecrite du client avant l'emission peut eviter des contestations ulterieures.</p>
<p><strong>Quel delai pour emettre un avoir ?</strong> Il n'y a pas de delai legal strict, mais emettre l'avoir rapidement (dans les 30 jours suivant l'evenement declencheur) est une bonne pratique pour maintenir une comptabilite propre.</p>
<p><strong>Un avoir peut-il etre negatif ?</strong> Dans la pratique, un avoir represente un credit en faveur du client. Selon la presentation choisie, les montants peuvent apparaitre soit en positif (credit note explicite), soit avec un signe moins (annulation de la facture). Les deux sont acceptes comptablement.</p>
<p><strong>Faut-il un avoir pour rembourser un acompte non utilise ?</strong> Oui. Si vous avez emis une facture d'acompte et que la prestation n'a pas lieu, vous devez emettre un avoir sur cet acompte avant de proceder au remboursement.</p>
    `.trim(),
  },

  // ============================================================
  // ARTICLE A5 : plateforme-dematerialisation-partenaire-pdp
  // Requete : plateforme de dematerialisation partenaire PDP
  // Volume estime : 100-300 / mois
  // ============================================================
  {
    slug: 'plateforme-dematerialisation-partenaire-pdp',
    title: "PDP (Plateforme de Dematerialisation Partenaire) : qu'est-ce que c'est et comment choisir ? (2026)",
    metaTitle: "Plateforme de dematerialisation partenaire (PDP) : definition et choix 2026",
    metaDescription: "Qu'est-ce qu'une PDP (Plateforme de Dematerialisation Partenaire) et comment en choisir une pour la facturation electronique obligatoire ? Guide complet, liste des criteres et logiciels conformes en 2026.",
    excerpt: "PDP, PPF, e-reporting : le jargon de la facturation electronique peut etre decourageant. Ce guide explique clairement ce qu'est une PDP, pourquoi vous en avez besoin et comment choisir la bonne solution pour votre activite.",
    date: '2026-12-01',
    readTime: 9,
    category: 'Facturation electronique',
    keywords: ['plateforme de dematerialisation partenaire', 'PDP facturation', 'PDP e-facture', 'qu est ce qu une PDP', 'PDP vs PPF', 'facturation electronique PDP freelance'],
    image: '/blog/plateforme-dematerialisation-partenaire-pdp.svg',
    author: "L'equipe FacturationPro",
    tags: ['PDP', 'facturation electronique', 'dematerialisation', 'e-facture', 'DGFiP'],
    content: `
<h2>PDP : definition simple</h2>
<p>Une PDP, ou Plateforme de Dematerialisation Partenaire, est une entreprise privee qui a recu l'agrement de la DGFiP (Direction generale des finances publiques) pour transmettre des factures electroniques entre entreprises francaises. Concretement, c'est l'intermediaire technique entre votre logiciel de facturation et votre client ou fournisseur, dans le cadre de l'obligation de facturation electronique.</p>
<p>Pour comprendre le role d'une PDP, imaginez un La Poste numerique : quand vous envoyez une lettre, La Poste prend en charge la transmission et garantit la livraison. Une PDP fait la meme chose avec vos factures electroniques, en garantissant en plus leur authenticite, leur integrite et leur transmission aux services fiscaux.</p>

<h2>Pourquoi une PDP est-elle necessaire ?</h2>
<p>La loi de finances 2020 et ses decrets d'application ont rendu obligatoire la facturation electronique entre toutes les entreprises francaises assujetties a la TVA. Contrairement aux pays nordiques ou la facturation electronique repose sur un reseau public (Peppol), la France a choisi un modele mixte : un portail public d'etat (le PPF) et des PDP privees agreees qui s'y connectent.</p>
<p>Cette architecture garantit plusieurs choses :</p>
<ul>
<li><strong>L'authenticite :</strong> la facture vient bien de l'emetteur annonce (via signature electronique et horodatage)</li>
<li><strong>L'integrite :</strong> la facture n'a pas ete modifiee apres emission</li>
<li><strong>La lisibilite :</strong> la facture est dans un format exploitable (Factur-X, UBL, CII)</li>
<li><strong>La transmission fiscale :</strong> les donnees de TVA sont transmises automatiquement a l'administration (e-reporting)</li>
</ul>

<h2>PDP vs PPF : comprendre la difference</h2>
<p>En France, il existe deux types de plateformes pour gerer la facturation electronique :</p>
<ul>
<li><strong>Le PPF (Portail Public de Facturation) :</strong> c'est la solution gratuite de l'Etat. Elle est accessible a toutes les entreprises et garantit la conformite legale. Ses limites : c'est un portail web manuel, sans API pour les logiciels, sans automatisation avancee, et peu adapte a un usage professionnel quotidien.</li>
<li><strong>Une PDP (Plateforme de Dematerialisation Partenaire) :</strong> c'est une solution privee agreee, generalement integree dans votre logiciel de facturation. Elle offre des fonctionnalites avancees (integration comptable, automatisation, archivage, suivi en temps reel) et se connecte au PPF pour l'echange et la transmission aux services fiscaux.</li>
</ul>
<p>Les deux options sont legalement equivalentes. Pour la quasi-totalite des professionnels, une PDP integree dans leur logiciel est bien plus pratique.</p>

<h2>Comment une PDP obtient-elle son agrement ?</h2>
<p>L'agrement PDP est delivre par la DGFiP apres une phase de qualification stricte. Pour etre agreee, une plateforme doit :</p>
<ol>
<li>S'inscrire sur le portail de pre-enregistrement de la DGFiP</li>
<li>Passer une phase de qualification technique (connexion au PPF, formats de factures, e-reporting)</li>
<li>Realiser des tests d'interoperabilite avec d'autres PDP</li>
<li>Obtenir la signature du contrat de service avec la DGFiP</li>
<li>Maintenir son agrement par des audits reguliers</li>
</ol>
<p>La liste officielle des PDP agreees est disponible sur le site de la DGFiP. Elle est mise a jour au fur et a mesure des agremens. En 2026, plusieurs dizaines de plateformes figurent sur cette liste, dont les modules de facturation electronique de logiciels comme <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> et Tiime.</p>

<h2>Qu'est-ce que l'e-reporting ?</h2>
<p>L'e-reporting est l'obligation paralelle a la facturation electronique : transmettre a l'administration fiscale les donnees de TVA sur les transactions qui ne font pas l'objet d'une facture electronique (ventes aux particuliers, transactions avec des entreprises etrangeres). La PDP que vous choisissez doit gerer cet e-reporting automatiquement, sinon c'est une contrainte supplementaire a gerer manuellement.</p>

<h2>Comment choisir sa PDP : les questions a poser</h2>
<p>Voici les questions cles avant de choisir une PDP :</p>
<ul>
<li><strong>Est-elle deja agreee par la DGFiP ?</strong> Verifiez la liste officielle. Certains editeurs annoncent une "conformite" sans agrement officiel.</li>
<li><strong>S'integre-t-elle a mon logiciel actuel ?</strong> Le cas ideal est un logiciel de facturation qui integre directement une PDP agreee (comme Pennylane ou Tiime).</li>
<li><strong>Gere-t-elle tous les formats requis ?</strong> Factur-X est le format principal pour les PME/TPE francaises. UBL et CII sont aussi requis pour l'interoperabilite europeenne.</li>
<li><strong>Comment gere-t-elle le e-reporting ?</strong> L'automatisation du e-reporting est un critere cle pour eviter les taches manuelles.</li>
<li><strong>Quel est le niveau de support ?</strong> La transition vers la facturation electronique est technique. Un support reactif est important.</li>
</ul>

<h2>Les logiciels avec PDP integree pour freelances et TPE</h2>
<p>Pour la grande majorite des independants et TPE, la bonne approche est de choisir un logiciel de facturation qui integre une PDP. Voici les options certifiees ou avancees en 2026 :</p>
<ul>
<li><strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> :</strong> PDP certifiee, facturation electronique nativement integree. Solution complete pour les entreprises avec un expert-comptable. A partir de 26 EUR/mois.</li>
<li><strong><a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored">Tiime</a> :</strong> PDP certifiee via Tiime Account. Bonne option pour les micro-entrepreneurs qui veulent anticiper. A partir de 12 EUR/mois.</li>
<li><strong><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> :</strong> roadmap PDP 2027. Tres bien adapte aux micro-entrepreneurs, PDP a venir. A partir de 7 EUR/mois.</li>
<li><strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> :</strong> partenariat PDP en cours. Solution recommandee pour les freelances en SASU/EURL. A partir de 9 EUR/mois.</li>
</ul>
<p>Notre recommandation : si la conformite PDP est une priorite immediate, choisissez Pennylane ou Tiime Account qui sont certifies. Si votre obligation d'emission n'arrive qu'en 2028 (TPE, freelance), un outil avec roadmap PDP claire comme Indy ou Freebe est suffisant, a condition de surveiller les mises a jour.</p>

<h2>Calendrier de l'obligation : ce qui s'applique a vous</h2>
<ul>
<li><strong>Depuis septembre 2026 :</strong> vous devez pouvoir recevoir des factures electroniques. C'est deja en vigueur.</li>
<li><strong>Septembre 2027 :</strong> obligation d'emission pour les grandes entreprises (+250 salaries ou +50M EUR CA). Si vous etes leur fournisseur, ils vous enverront des factures electroniques et attendront les votres.</li>
<li><strong>Septembre 2028 :</strong> obligation d'emission pour toutes les PME, TPE et micro-entrepreneurs.</li>
</ul>
<p>Consultez notre <a href="/blog/plateforme-agreee-facturation-electronique-choisir">guide complet pour choisir sa plateforme agreee</a> et notre <a href="/blog/facturation-electronique-auto-entrepreneur-2027">guide facturation electronique pour auto-entrepreneurs</a> pour aller plus loin.</p>

<h2>FAQ : PDP et facturation electronique</h2>
<p><strong>Une PDP est-elle obligatoire ou peut-on utiliser le PPF ?</strong> Les deux sont legalement equivalents. Le PPF est gratuit mais manuel et peu pratique. Une PDP (souvent integree dans votre logiciel) est plus adaptee a un usage professionnel. Aucune des deux n'est "obligatoire" par rapport a l'autre.</p>
<p><strong>Est-ce que ma PDP peut emettre des factures vers l'etranger ?</strong> La facturation electronique obligatoire ne concerne que les transactions entre entreprises francaises assujetties a la TVA (B2B domestique). Pour les factures a l'export ou les clients etrangers, les regles sont differentes et le systeme PDP/PPF ne s'applique pas.</p>
<p><strong>Combien coute une PDP ?</strong> Les PDP integrees dans des logiciels de facturation sont generalement incluses dans l'abonnement mensuel. Pour les grandes entreprises utilisant une PDP standalone, les tarifs varient selon les volumes (souvent entre 0,10 et 0,50 EUR par facture).</p>
<p><strong>Une startup peut-elle devenir PDP ?</strong> Oui, la DGFiP accepte les candidatures de tout operateur prive souhaitant devenir PDP, sous reserve de passer la qualification technique. Le processus est long (12 a 24 mois) et couteux, mais plusieurs editeurs de logiciels de taille moyenne l'ont fait.</p>
    `.trim(),
  },

  // ============================================================
  // ARTICLE A8 : logiciel-facturation-medecin-liberal-2026
  // Requete : logiciel facturation medecin liberal
  // Volume estime : ~400 / mois
  // ============================================================
  {
    slug: 'logiciel-facturation-medecin-liberal-2026',
    title: 'Logiciel de facturation pour medecin liberal en 2026 : quels outils pour vos honoraires et FSE ?',
    metaTitle: 'Logiciel facturation medecin liberal 2026 : comparatif complet',
    metaDescription: 'Quel logiciel de facturation choisir pour un medecin liberal en 2026 ? FSE, feuilles de soins electroniques, Sesam-Vitale, declaration URSSAF : comparatif des solutions adaptees aux professionnels de sante.',
    excerpt: 'Entre les FSE, la declaration URSSAF BNC, les honoraires secteur 1/2/3 et la e-facturation : un medecin liberal a des besoins tres specifiques. Tour d horizon des logiciels adaptes en 2026.',
    date: '2026-12-01',
    readTime: 11,
    category: 'Logiciels',
    keywords: ['logiciel facturation medecin liberal', 'logiciel comptabilite medecin liberal', 'logiciel BNC medecin', 'feuilles de soins electroniques logiciel', 'facturation honoraires medecin'],
    image: '/blog/logiciel-facturation-medecin-liberal-2026.svg',
    author: "L'equipe FacturationPro",
    tags: ['medecin', 'liberal', 'BNC', 'professionnel de sante', 'FSE', 'Sesam-Vitale'],
    content: `
<h2>La facturation d'un medecin liberal : un cas particulier</h2>
<p>La facturation d'un medecin liberal est fondamentalement differente de celle d'un freelance classique. Elle implique des processus specifiques au systeme de sante francais que la plupart des logiciels de facturation generalistes ne gerent pas : feuilles de soins electroniques (FSE), tiers payant Sesam-Vitale, cotations NGAP/CCAM, Carte de Professionnel de Sante (CPS), transmission en temps reel a la CPAM.</p>
<p>Ce guide distingue clairement deux besoins :</p>
<ul>
<li>La <strong>facturation des actes medicaux</strong> (FSE, Sesam-Vitale) : logiciels metier medicaux specifiques</li>
<li>La <strong>comptabilite et gestion financiere</strong> du cabinet (declaration BNC, URSSAF, charges) : logiciels generalistes adaptes aux professions liberales</li>
</ul>
<p>Les deux sont necessaires, et souvent complementaires.</p>

<h2>Logiciels de facturation des actes medicaux (FSE)</h2>
<p>Pour la facturation des actes aupres des caisses d'assurance maladie, vous avez besoin d'un logiciel certifie Sesam-Vitale (certification delivree par le GIE SESAM-Vitale). Ces logiciels sont specifiques a la medecine et ne sont pas couverts par ce guide - consultez le site de l'Assurance Maladie pour la liste officielle des logiciels certifies (Doctolib, Maiia, Desmos Sante, MedScript, etc.).</p>
<p>Ces logiciels gerent : la lecture de la carte Vitale du patient, la transmission electronique des FSE a la CPAM, le retour des flux de remboursement, la gestion du tiers payant. Ils ne gerent generalement pas la comptabilite globale du cabinet (revenus BNC, charges, URSSAF, impots).</p>

<h2>Logiciels de comptabilite et gestion financiere du cabinet</h2>
<p>En parallele des logiciels de facturation medicale, un medecin liberal a besoin d'un outil pour gerer ses revenus et charges au sens comptable et fiscal :</p>
<ul>
<li>Suivi du chiffre d'affaires (honoraires total, par type d'acte, par periode)</li>
<li>Suivi des charges deductibles (loyer cabinet, materiel medical, cotisations URPS, formation...)</li>
<li>Calcul et declaration des cotisations URSSAF (BNC, Cipav ou CARMF pour les medecins)</li>
<li>Declaration 2035 (declaration annuelle BNC) preparee pour l'expert-comptable ou remplie directement</li>
<li>Suivi de tresorerie</li>
</ul>

<h2>Les meilleurs logiciels generalistes pour medecin liberal en 2026</h2>

<h3>Indy : le choix des professions liberales BNC</h3>
<p><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> s'est specialise dans les professions liberales au regime BNC (benefices non commerciaux), ce qui inclut les medecins, chirurgiens, dentistes, kinesitherapeutes et autres professionnels de sante en liberal.</p>
<p><strong>Ce qu'Indy couvre pour un medecin liberal :</strong></p>
<ul>
<li>Synchronisation bancaire avec les principaux comptes professionnels</li>
<li>Categorisation automatique des depenses selon le plan comptable BNC</li>
<li>Calcul automatique des cotisations URSSAF avec alerte si depassement de seuil</li>
<li>Preparation de la declaration 2035 avec le comptable ou en autonomie</li>
<li>Suivi des recettes par periode (mensuel, trimestriel, annuel)</li>
<li>Gestion des notes de frais et frais de deplacement (tres utiles pour les medecins avec plusieurs cabinets)</li>
</ul>
<p><strong>Limites :</strong> Indy ne gere pas les FSE ni la transmission Sesam-Vitale. Il est complementaire de votre logiciel metier medical, pas un remplacement. A partir de 7 EUR/mois pour les independants.</p>

<h3>Pennylane : pour les cabinets avec un expert-comptable</h3>
<p><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> est particulierement adapte si vous travaillez avec un expert-comptable specialise en professions de sante. La plateforme permet au comptable de travailler directement sur vos donnees en temps reel, ce qui reduit les honoraires de comptabilite (moins de ressaisie, moins d'allers-retours).</p>
<p><strong>Points forts pour les medecins :</strong></p>
<ul>
<li>Partage en temps reel avec le cabinet comptable</li>
<li>Gestion des immobilisations (materiel medical, mobilier cabinet)</li>
<li>Suivi des investissements et amortissements</li>
<li>Gestion multi-comptes (utile si vous avez un compte perso et un compte cabinet)</li>
<li>Facturation electronique certifiee PDP (utile si vous avez des patients ou structures qui requierent une facturation formelle)</li>
</ul>
<p>A partir de 26 EUR/mois.</p>

<h3>Axonaut : pour les cabinets medicaux avec personnel</h3>
<p>Si vous avez un cabinet avec secretaire, assistante medicale ou associes, <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Axonaut</a> offre une gestion plus complete : CRM patients, planning, devis (pour les actes hors nomenclature comme l'esthetique medicale), facturation non conventionnee, et RH basique. C'est davantage un outil de gestion de cabinet que de comptabilite pure.</p>

<h2>Le cas particulier des medecins en secteur 2 et 3</h2>
<p>Les medecins en secteur 2 (honoraires libres) et secteur 3 ont des revenus qui incluent des depassements d'honoraires. Ces depassements doivent etre trackes separement pour la declaration fiscale et pour le calcul des cotisations (la CARMF prend en compte les revenus nets BNC).</p>
<p>Indy et Pennylane permettent de categoriser les depassements d'honoraires separement des honoraires conventionnes, ce qui facilite la preparation de la 2035 et le justificatif de revenus pour la CARMF.</p>

<h2>Quid de la e-facturation pour les medecins liberaux ?</h2>
<p>L'obligation de facturation electronique B2B concerne theoriquement tous les assujettis a la TVA. Les medecins liberaux sont generalement exoneres de TVA sur leurs actes medicaux (article 261 du CGI pour les soins medicaux), ce qui les place en dehors du perimetre de la reforme e-facturation pour leurs actes courants.</p>
<p>Cependant, si vous facturez des activites taxables (formation medicale continue, expertise medicale, activites de conseil non medicales), vous pourriez etre concerne. Verifiez avec votre expert-comptable specialise en professions de sante.</p>

<h2>Combien ca coute : tableau recapitulatif</h2>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead>
<tr style="background:#f1f5f9;">
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Outil</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Prix/mois</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">BNC / 2035</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Synchro bancaire</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Partage comptable</th>
<th style="padding:10px 12px;text-align:left;border-bottom:2px solid #e2e8f0;">Adapte si</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Indy</strong></td>
<td style="padding:10px 12px;">7 EUR</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Partiel</td>
<td style="padding:10px 12px;">Medecin solo, peu de charges complexes</td>
</tr>
<tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Pennylane</strong></td>
<td style="padding:10px 12px;">26 EUR</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui (natif)</td>
<td style="padding:10px 12px;">Avec expert-comptable, immobilisations</td>
</tr>
<tr style="border-bottom:1px solid #e2e8f0;">
<td style="padding:10px 12px;"><strong>Axonaut</strong></td>
<td style="padding:10px 12px;">59 EUR</td>
<td style="padding:10px 12px;">Partiel</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Oui</td>
<td style="padding:10px 12px;">Cabinet avec personnel, actes hors nomenclature</td>
</tr>
</tbody>
</table>
</div>

<h2>Notre recommandation pour un medecin liberal</h2>
<p><strong>Stack recommande :</strong> logiciel metier certifie Sesam-Vitale (Doctolib, Maiia, Desmos...) + <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> pour la comptabilite BNC. Cette combinaison couvre 90% des besoins d'un medecin en cabinet solo pour environ 7 EUR/mois.</p>
<p>Si vous avez un expert-comptable specialise, remplacez Indy par <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> pour faciliter la collaboration en temps reel et reduire les honoraires comptables.</p>

<h2>FAQ : logiciel de facturation medecin liberal</h2>
<p><strong>Un medecin liberal doit-il tenir une comptabilite ?</strong> Oui, les medecins liberaux sont soumis au regime BNC (benefices non commerciaux) et doivent tenir une comptabilite de tresorerie. Ils doivent deposer une declaration 2035 annuelle. Les medecins adherant a une AGA (Association de Gestion Agree) beneficient d'avantages fiscaux.</p>
<p><strong>Quel est le meilleur logiciel pour preparer la declaration 2035 ?</strong> Indy est tres bien positionne pour la 2035 des medecins liberaux en regime BNC. Pennylane est preferable si vous avez un expert-comptable, car il permet une collaboration en temps reel et simplifie la preparation du dossier fiscal.</p>
<p><strong>Un logiciel de facturation remplace-t-il l'expert-comptable pour un medecin ?</strong> Non. Un medecin liberal a des specificites fiscales (cotisations CARMF, deductions specifiques, immobilisations materiel medical) qui justifient l'expertise d'un comptable specialise en professions de sante. Le logiciel facilite la collaboration et reduit le temps de travail du comptable, mais ne le remplace pas.</p>
<p><strong>Les medecins sont-ils concernes par la e-facturation obligatoire ?</strong> En general non, car les soins medicaux sont exoneres de TVA. Si vous avez des activites taxables (formation, expertise, conseil), consultez votre comptable. La regle generale : les assujettis a la TVA sont concernes, les exoneres ne le sont pas.</p>
    `.trim(),
  },

  // ============================================================
  // ARTICLE A9 : facture-tva-intracommunautaire-autoliquidation
  // Requete : facture tva intracommunautaire autoliquidation
  // Volume estime : ~600 / mois
  // ============================================================
  {
    slug: 'facture-tva-intracommunautaire-autoliquidation',
    title: 'TVA intracommunautaire et autoliquidation : comment facturer correctement un client europeen ?',
    metaTitle: 'TVA intracommunautaire autoliquidation : facture et mentions obligatoires 2026',
    metaDescription: "Comment facturer un client professionnel en Europe en 2026 ? TVA intracommunautaire, autoliquidation, mentions obligatoires sur la facture, numero de TVA intracommunautaire : guide complet pour freelances et TPE.",
    excerpt: "Vous avez un client en Allemagne, Espagne ou Belgique ? Les regles de TVA changent. Guide complet sur la TVA intracommunautaire, l'autoliquidation, les mentions a mettre sur la facture et comment declarer.",
    date: '2026-12-01',
    readTime: 12,
    category: 'Guides',
    keywords: ['tva intracommunautaire autoliquidation', 'facture client europeen', 'autoliquidation tva', 'mentions facture tva intracommunautaire', 'numero tva intracommunautaire'],
    image: '/blog/facture-tva-intracommunautaire-autoliquidation.svg',
    author: "L'equipe FacturationPro",
    tags: ['TVA', 'intracommunautaire', 'autoliquidation', 'Europe', 'export', 'freelance'],
    content: `
<h2>TVA intracommunautaire : le principe de base</h2>
<p>Quand vous facturez un client professionnel (assujetti a la TVA) dans un autre pays de l'Union Europeenne, les regles de TVA sont differentes des regles nationales. Le principe fondamental est celui de la territorialite de la TVA : pour les prestations de services B2B, la TVA est due dans le pays du client, pas dans le pays du prestataire.</p>
<p>Cela signifie que si vous etes freelance francais et que vous facturez une entreprise allemande assujettie a la TVA, vous ne facturez pas de TVA francaise. C'est le client allemand qui va lui-meme declarer et payer la TVA en Allemagne selon ses regles nationales. C'est ce qu'on appelle l'autoliquidation de la TVA.</p>

<h2>Quand l'autoliquidation s'applique-t-elle ?</h2>
<p>L'autoliquidation s'applique dans les conditions suivantes :</p>
<ul>
<li><strong>Vous facturez un professionnel (B2B) :</strong> votre client doit etre assujetti a la TVA dans son pays. Si c'est un particulier (B2C), les regles sont differentes.</li>
<li><strong>Votre client est dans un autre pays de l'UE :</strong> Allemagne, Belgique, Espagne, Italie, Pays-Bas, Autriche, etc.</li>
<li><strong>Il s'agit de prestations de services :</strong> conseil, developpement informatique, design, formation, traduction, etc. Pour les ventes de biens physiques, les regles sont differentes (livraisons intracommunautaires).</li>
<li><strong>Vous avez un numero de TVA intracommunautaire valide :</strong> vous devez etre assujetti a la TVA en France (au-dessus des seuils de franchise) pour facturer en TVA intracommunautaire.</li>
</ul>
<p><strong>Cas particulier : auto-entrepreneur sous franchise TVA.</strong> Si vous etes micro-entrepreneur sous le regime de la franchise de TVA (en dessous des seuils : 37 500 EUR pour les services en 2026), vous ne facturez jamais de TVA, que ce soit pour des clients francais ou europeens. Vous n'avez pas de numero de TVA intracommunautaire actif. L'autoliquidation ne vous concerne pas dans ce cas.</p>

<h2>Les mentions obligatoires sur une facture intracommunautaire</h2>
<p>Une facture pour un client professionnel europeen doit contenir des mentions specifiques en plus des mentions habituelles :</p>
<ul>
<li><strong>Votre numero de TVA intracommunautaire :</strong> format FR + 11 chiffres pour la France (ex : FR12345678901). Vous l'obtenez aupres des impots via votre espace professionnel en ligne.</li>
<li><strong>Le numero de TVA intracommunautaire de votre client :</strong> il doit vous le fournir. Verifiez sa validite sur le site VIES (systeme de validation de la TVA de la Commission Europeenne).</li>
<li><strong>La mention "Autoliquidation"</strong> ou "Reverse charge" (en anglais) ou la reference a l'article 196 de la directive TVA : "TVA autoliquidee par le preneur - Art. 283 1 du CGI"</li>
<li><strong>Le montant HT</strong> de la facture : il n'y a pas de TVA sur une facture intracommunautaire, donc pas de ligne TVA, pas de montant TTC different du HT.</li>
<li><strong>La devise</strong> si ce n'est pas l'euro (mention du taux de change si applicable)</li>
</ul>
<p>Les mentions habituelles restent obligatoires : vos coordonnees completes, celles du client, le detail des prestations, le numero et la date de facture, les conditions de paiement.</p>

<h2>Exemple de facture intracommunautaire conforme</h2>
<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;font-size:14px;margin:20px 0;">
<p><strong>FACTURE N FAC-2026-057</strong></p>
<p><strong>Emetteur :</strong> Jean Martin Conseil<br>
15 boulevard Haussmann, 75009 Paris<br>
SIRET : 456 789 123 00045<br>
TVA intracommunautaire : FR78456789123</p>
<p><strong>Client :</strong> Schmidt &amp; Partner GmbH<br>
Maximilianstrasse 12, 80333 Munich, Deutschland<br>
TVA intracommunautaire : DE123456789</p>
<p><strong>Date :</strong> 1er decembre 2026 | <strong>Echeance :</strong> 31 decembre 2026</p>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;margin-top:15px;">
<thead>
<tr style="background:#e2e8f0;">
<th style="padding:8px 10px;text-align:left;">Designation</th>
<th style="padding:8px 10px;text-align:right;">Quantite</th>
<th style="padding:8px 10px;text-align:right;">Prix unitaire HT</th>
<th style="padding:8px 10px;text-align:right;">Montant HT</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding:8px 10px;">Conseil en strategie digitale - decembre 2026</td>
<td style="padding:8px 10px;text-align:right;">1</td>
<td style="padding:8px 10px;text-align:right;">3 500,00 EUR</td>
<td style="padding:8px 10px;text-align:right;">3 500,00 EUR</td>
</tr>
</tbody>
</table>
</div>
<p style="margin-top:15px;"><strong>Total HT : 3 500,00 EUR</strong><br>
TVA autoliquidee par le preneur - Art. 283 1 du CGI / Art. 196 de la directive 2006/112/CE<br>
<strong>Total a payer : 3 500,00 EUR</strong></p>
</div>

<h2>Comment declarer la TVA intracommunautaire en France ?</h2>
<p>En tant que prestataire francais assujetti a la TVA, vous devez declarer vos prestations intracommunautaires dans votre declaration de TVA francaise (CA3 ou CA12) et dans la Declaration d'Echanges de Services (DES).</p>
<ul>
<li><strong>Sur votre declaration TVA :</strong> les prestations intracommunautaires apparaissent dans les cases dediees aux "prestations de services imposables dans un autre etat membre" (case B4 sur la CA3 selon les versions). Pas de TVA collectee, mais l'operation doit figurer.</li>
<li><strong>Declaration d'Echanges de Services (DES) :</strong> obligatoire pour toute prestation de service B2B intracommunautaire, a declarer mensuellement sur le portail des douanes. Cette declaration recense par pays et par numero de TVA du client le montant des prestations. A ne pas oublier sous peine d'amende.</li>
</ul>
<p>La DES est souvent oubliee par les freelances qui commencent a facturer des clients europeens. Les amendes sont de 750 EUR par declaration manquante et 15 EUR par information incorrecte ou manquante.</p>

<h2>Verifier le numero de TVA de votre client europeen</h2>
<p>Avant d'emettre une facture en autoliquidation, vous devez vous assurer que votre client est bien assujetti a la TVA dans son pays. Pour ca, utilisez le systeme VIES (VAT Information Exchange System) accessible sur le site de la Commission Europeenne.</p>
<p>Cette verification est importante : si vous facturez sans TVA un client dont le numero de TVA n'est pas valide, vous etes responsable de la TVA non collectee. Conservez toujours une trace de la verification VIES (capture d'ecran datee par exemple).</p>

<h2>Autoliquidation avec un logiciel de facturation</h2>
<p>Les bons logiciels de facturation gerent automatiquement les factures intracommunautaires :</p>
<ul>
<li><strong><a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored">Indy</a> :</strong> configuration du regime TVA du client (intracommunautaire), generation automatique de la mention d'autoliquidation, sans TVA sur la facture. Tres bien adapte pour les freelances avec quelques clients europeens.</li>
<li><strong><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog" rel="nofollow sponsored">Freebe</a> :</strong> gestion native des factures europeennes avec autoliquidation automatique. Bien positionne pour les freelances en SASU/EURL avec clients internationaux.</li>
<li><strong><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored">Pennylane</a> :</strong> gestion avancee de la TVA intracommunautaire avec rapprochement comptable. Ideal si vous avez de nombreux clients europeens ou si vous travaillez avec un expert-comptable.</li>
<li><strong><a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored">Axonaut</a> :</strong> gestion complete de la TVA intracommunautaire pour les TPE avec un volume de facturation important vers l'Europe.</li>
</ul>

<h2>Cas particuliers a connaitre</h2>
<ul>
<li><strong>Client europeen non assujetti a la TVA (particulier) :</strong> les regles sont differentes. Pour les services electroniques B2C, le systeme OSS (One Stop Shop) peut s'appliquer. Consultez votre expert-comptable si vous avez des clients particuliers europeens.</li>
<li><strong>Client hors UE (Suisse, UK post-Brexit, Etats-Unis...) :</strong> ce n'est pas de la TVA intracommunautaire mais de l'export. Les prestations sont generalement exonerees de TVA francaise, avec des regles propres selon le pays. La DES ne s'applique pas pour les pays hors UE.</li>
<li><strong>Auto-entrepreneur sous franchise TVA avec client europeen :</strong> vous facturez HT, sans TVA, sans mention d'autoliquidation. Vous mentionnez "TVA non applicable - article 293 B du CGI" comme sur vos factures francaises. Pas de DES a faire non plus.</li>
<li><strong>Depassement du seuil de franchise en cours d'annee :</strong> si vous depassez le seuil de franchise TVA (37 500 EUR) pendant l'annee, vous devez collecter la TVA des le depassement. Pour vos clients europeens assujettis, vous devez alors obtenir votre numero de TVA intracommunautaire et passer en autoliquidation.</li>
</ul>

<h2>FAQ : TVA intracommunautaire et autoliquidation</h2>
<p><strong>Dois-je facturer la TVA a un client en Belgique ?</strong> Non, si votre client belge est assujetti a la TVA. Vous facturez HT avec la mention d'autoliquidation. Votre client declare et paye la TVA en Belgique selon son taux national. Verifiez son numero de TVA via VIES avant de facturer.</p>
<p><strong>Qu'est-ce que la Declaration d'Echanges de Services (DES) ?</strong> La DES est une declaration mensuelle obligatoire a faire aupres des douanes francaises pour toute prestation de service B2B intracommunautaire. Elle recense le detail de vos factures par pays et par numero de TVA client. Ne pas la faire expose a des amendes de 750 EUR par declaration manquante.</p>
<p><strong>Un auto-entrepreneur doit-il faire la DES ?</strong> Non, si vous etes sous le regime de la franchise de TVA (non assujetti a la TVA), la DES ne s'applique pas. Elle ne concerne que les assujettis a la TVA qui realisent des prestations B2B intracommunautaires.</p>
<p><strong>Comment obtenir mon numero de TVA intracommunautaire ?</strong> Le numero de TVA intracommunautaire est attribue automatiquement lors de votre assujettissement a la TVA. Vous le trouvez dans votre espace professionnel sur impots.gouv.fr. Si vous venez de passer le seuil de franchise, contactez votre service des impots (SIE) pour l'activer.</p>
<p><strong>Que faire si mon client europeen ne me donne pas son numero de TVA ?</strong> Sans numero de TVA valide de votre client, vous ne pouvez pas appliquer l'autoliquidation. Vous devriez theoriquement collecter la TVA selon les regles B2C, ce qui implique potentiellement le systeme OSS. En pratique, insistez aupres de votre client pour obtenir son numero de TVA : sans lui, la situation fiscale se complique pour les deux parties.</p>
    `.trim(),
  },
  {
    slug: 'facture-pro-forma',
    title: 'Facture pro forma : définition, modèle et mentions obligatoires',
    excerpt: 'La facture pro forma n\'est pas une facture au sens fiscal. Elle ne génère pas d\'obligation de paiement et n\'est pas comptabilisée. Tour des mentions obligatoires et des cas d\'usage.',
    date: '2026-12-07',
    readTime: 7,
    category: 'Guides',
    keywords: ['facture pro forma', 'factura pro forma', 'modèle facture pro forma', 'mentions obligatoires facture pro forma'],
    content: `
<h2>Facture pro forma ou facture définitive : la différence en pratique</h2>
<p>Une facture pro forma ressemble à une facture ordinaire mais n'en est pas une au sens fiscal. Elle ne génère aucune obligation de paiement, ne figure dans aucun livre comptable et ne permet pas de récupérer la TVA. Le terme "pro forma" vient du latin et signifie "pour la forme", ce qui résume bien son statut : c'est un document indicatif, non une pièce comptable.</p>
<p>La vraie facture doit respecter les règles de l'article 289 du Code général des impôts : numérotation chronologique, 15 mentions légales obligatoires, archivage sur 10 ans. La pro forma n'est soumise à aucune de ces contraintes, à condition qu'elle soit clairement identifiée comme telle dans son titre.</p>

<h2>Les 3 situations où la facture pro forma est utile</h2>
<p><strong>Importation ou exportation de marchandises.</strong> Les douanes exigent souvent une facture pro forma pour évaluer la valeur des marchandises avant dédouanement. Elle précise le prix unitaire, la description et l'origine des produits. Les autorités douanières de plus de 50 pays acceptent ce document pour les formalités d'entrée de marchandises.</p>
<p><strong>Validation budgétaire côté client.</strong> Avant de lancer un projet, un client peut avoir besoin d'un document chiffré pour obtenir un accord interne ou débloquer un budget. La pro forma lui fournit ce support écrit sans engager formellement le prestataire sur un délai ou un périmètre définitif.</p>
<p><strong>Remplacement provisoire de la facture.</strong> Certains prestataires envoient une pro forma pour permettre au client de passer une commande en urgence, en attendant la facture définitive après livraison ou réalisation. Cette pratique est courante dans le commerce international et la distribution B2B.</p>

<h2>Les mentions à inclure sur une facture pro forma</h2>
<p>Aucun article du Code de commerce ne définit exactement le contenu d'une facture pro forma. En pratique, les professionnels incluent les mêmes éléments qu'une facture ordinaire, avec deux ajouts indispensables :</p>
<ul>
<li>La mention visible <strong>"FACTURE PRO FORMA"</strong> ou <strong>"DOCUMENT PRO FORMA"</strong>, placée en haut du document, de préférence dans le titre</li>
<li>Une <strong>date de validité</strong>, généralement entre 15 et 30 jours selon l'usage commercial</li>
</ul>
<p>Les autres mentions recommandées :</p>
<ul>
<li>Vos coordonnées complètes : raison sociale, SIRET, adresse, coordonnées de contact</li>
<li>Les coordonnées du client destinataire</li>
<li>La désignation détaillée des prestations ou produits avec leur quantité</li>
<li>Le prix unitaire HT et le total HT</li>
<li>Le taux de TVA applicable ou la mention de franchise si vous êtes micro-entrepreneur sous le seuil de 37 500 EUR (services) ou 85 000 EUR (ventes en 2026), règles détaillées dans le <a href="/guide/facturation-freelance-france-guide-complet">guide de la facturation freelance en France</a></li>
<li>Le total TTC</li>
<li>Les conditions de paiement envisagées et les délais prévus</li>
</ul>
<p>Vous n'avez pas à lui attribuer de numéro de facture. La pro forma peut avoir sa propre séquence de numérotation, distincte de celle de vos factures officielles.</p>

<h2>Facture pro forma et TVA</h2>
<p>Une facture pro forma ne déclenche pas l'exigibilité de la TVA. Pour les prestations de services, la TVA est exigible à l'encaissement selon l'article 269 du CGI. Pour les livraisons de biens, elle est exigible à la livraison. La pro forma, qui intervient avant ces deux événements, ne modifie pas ces règles.</p>
<p>Votre client ne peut donc pas déduire la TVA figurant sur une pro forma, même si vous êtes assujetti. La déduction ne sera possible que sur la facture définitive. Pour les opérations d'exportation hors UE, la pro forma valorise les marchandises pour les douanes mais la TVA française ne s'applique pas (exonération à l'export).</p>

<h2>Comment créer une facture pro forma</h2>
<p>La majorité des logiciels de facturation permettent de créer un document pro forma à partir d'un devis ou d'un brouillon de facture. Il suffit d'ajouter manuellement la mention "PRO FORMA" dans le titre ou l'en-tête, sans lui attribuer de numéro définitif dans votre séquence de facturation.</p>
<p>Une alternative simple : utiliser un modèle Word ou Google Docs avec vos informations pré-remplies. Ajoutez le mot "PRO FORMA" en gras dans le titre, précisez la date de validité, et envoyez en PDF. Ce n'est pas un document comptable, donc les contraintes de mise en forme sont minimes.</p>
<p>Pour les volumes élevés, un logiciel comme <a href="https://c3po.link/QsBurabSNE">Tiime</a> ou <a href="https://www.indy.fr/?ae=2183">Indy</a> vous permet de suivre les documents émis et de les convertir en facture définitive en un clic, sans ressaisir les informations.</p>

<h2>FAQ : facture pro forma</h2>
<p><strong>Une facture pro forma peut-elle servir de justificatif de dépense ?</strong> Non. Seule la facture définitive constitue un justificatif comptable déductible. La pro forma ne peut pas être enregistrée comme charge dans votre comptabilité.</p>
<p><strong>Faut-il archiver une facture pro forma pendant 10 ans ?</strong> L'obligation d'archivage sur 10 ans concerne les factures fiscales au sens de l'article 289 du CGI. La pro forma n'y est pas soumise légalement, mais conservez-la si elle a servi à formaliser un accord commercial.</p>
<p><strong>Un auto-entrepreneur peut-il émettre une facture pro forma ?</strong> Oui, sans contrainte particulière. Ajoutez la mention "PRO FORMA" en haut du document, précisez la date de validité et incluez votre numéro de SIRET, qui est obligatoire sur tout document commercial.</p>
<p><strong>Une facture pro forma engage-t-elle le prestataire sur le prix ?</strong> Elle n'est pas juridiquement contraignante en tant que telle. Mais si le client l'a signée ou confirmée par email, un tribunal peut la qualifier d'offre commerciale acceptée et en tirer des conséquences sur le prix convenu.</p>
<p>Pour une facture classique, le <a href="/outils/modele-facture">générateur de modèle de facture</a> ajoute les mentions de base et la mention de franchise de TVA.</p>
    `.trim(),
  },
  {
    slug: 'devis-gratuit-auto-entrepreneur',
    title: 'Devis gratuit pour auto-entrepreneur : comment en faire un conforme',
    excerpt: 'Un auto-entrepreneur n\'est pas toujours tenu de remettre un devis écrit, mais dans certains secteurs et au-delà de 150 EUR, il est obligatoire. Voici les 9 mentions à inclure et les outils gratuits qui automatisent la mise en page.',
    date: '2026-12-07',
    readTime: 6,
    category: 'Guides',
    keywords: ['devis auto-entrepreneur', 'modèle devis auto-entrepreneur gratuit', 'devis conforme auto-entrepreneur', 'logiciel devis auto-entrepreneur gratuit'],
    content: `
<h2>Le devis est-il obligatoire pour un auto-entrepreneur ?</h2>
<p>En France, l'obligation de remettre un devis écrit dépend du secteur et du montant. Pour les artisans du bâtiment (plombiers, électriciens, peintres), un devis est obligatoire pour toute prestation supérieure à 150 EUR HT en vertu de l'article L.111-3 du Code de la consommation, dès lors que le client est un particulier.</p>
<p>Pour les autres prestations aux particuliers (informatique, ménage, cours particuliers, garde d'enfants), le devis écrit est obligatoire dès que le montant dépasse 100 EUR TTC, ou sur simple demande du client, quel que soit le montant, selon l'article L.111-1 du Code de la consommation.</p>
<p>Pour les prestations B2B (entre professionnels), aucun seuil légal ne rend le devis obligatoire. Mais sans devis signé, prouver le prix convenu en cas d'impayé devient plus difficile. La plupart des auto-entrepreneurs en émettent un dès que la mission dépasse 2 heures de travail.</p>

<h2>Les 9 mentions d'un devis conforme</h2>
<p>Un devis n'a pas de format imposé par la loi, mais certaines mentions le rendent valide devant un tribunal et évitent les contestations :</p>
<ul>
<li><strong>La date d'émission et le numéro du devis</strong>, par exemple DEV-2026-001 dans une séquence propre</li>
<li><strong>Vos coordonnées</strong> : nom ou raison sociale, adresse, numéro SIRET, et la mention "Entrepreneur individuel en micro-entreprise" comme forme juridique</li>
<li><strong>Les coordonnées du client</strong> : nom, adresse, et numéro de TVA si client professionnel assujetti à la TVA</li>
<li><strong>La description précise des prestations</strong> : intitulé, quantité ou durée en heures, prix unitaire HT</li>
<li><strong>Le total HT</strong> de l'ensemble des prestations listées</li>
<li><strong>La TVA</strong> : soit le taux et le montant, soit la mention "TVA non applicable, article 293 B du CGI" si votre chiffre d'affaires reste sous le seuil de franchise (37 500 EUR pour les services en 2026)</li>
<li><strong>Le total TTC</strong>, identique au total HT pour les auto-entrepreneurs sous franchise de TVA</li>
<li><strong>Les conditions de paiement</strong> : délai de règlement, acompte éventuel en pourcentage, pénalités de retard au taux légal ou supérieur</li>
<li><strong>La durée de validité</strong> : par convention commerciale, entre 1 et 3 mois selon la complexité du projet</li>
</ul>
<p>Pour les artisans du bâtiment, ajoutez le délai d'exécution des travaux, la date de début de chantier prévisionnelle, et la mention de votre assurance décennale (numéro de police et nom de l'assureur) si vos travaux y sont soumis.</p>

<h2>Outils gratuits pour faire un devis auto-entrepreneur</h2>
<p><a href="https://c3po.link/QsBurabSNE">Tiime</a> propose un plan entièrement gratuit qui inclut la création de devis en PDF. Vous renseignez vos informations une fois (SIRET, adresse, coordonnées bancaires) et le logiciel les insère automatiquement sur chaque nouveau devis. La conversion devis-vers-facture se fait en un clic, sans ressaisie. Tiime est utilisé par plus de 400 000 professionnels en France.</p>
<p><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> est pensé pour les freelances : suivi du taux de conversion devis (nombre de devis acceptés sur total émis), relances automatiques à la date d'expiration, historique par client. Son plan gratuit est limité à 3 devis et 3 factures actifs simultanément. Le plan Pro à 11,99 EUR/mois supprime ces limites.</p>
<p><a href="https://www.indy.fr/?ae=2183">Indy</a> inclut la gestion des devis dans son plan Starter à 7 EUR/mois. La synchronisation bancaire permet de vérifier en temps réel si un acompte a bien été encaissé après signature du devis.</p>
<p>Pour les volumes faibles (moins de 2 devis par mois), un fichier Google Docs avec un modèle pré-rempli fonctionne. Les logiciels apportent surtout de la valeur quand le nombre de clients augmente : relances automatiques, archivage par client, suivi des acceptations sur 12 mois glissants.</p>

<h2>Comment rendre un devis contraignant</h2>
<p>Un devis non signé est une offre commerciale unilatérale, pas un contrat. Pour le rendre opposable, deux options existent :</p>
<p><strong>La signature manuscrite ou électronique.</strong> Faites signer le devis "Bon pour accord" avec la date et les initiales sur chaque page si le document dépasse une page. Des outils comme Yousign ou Signaturely permettent la signature électronique à valeur probante. Certains logiciels de facturation (Tiime, Freebe) l'intègrent nativement.</p>
<p><strong>La confirmation par email.</strong> Si le client répond par email "Je valide le devis DEV-2026-001 pour 1 500 EUR HT", cette acceptation écrite peut valoir accord en cas de litige. Conservez tous les emails liés au devis, car ils constituent une preuve complémentaire de la relation contractuelle.</p>

<h2>Devis et acompte</h2>
<p>Vous pouvez demander un acompte sur la base d'un devis accepté, avant de commencer la mission. Émettez alors une facture d'acompte, avec sa propre numérotation, correspondant au pourcentage convenu dans le devis (30 %, 40 % ou 50 % selon l'usage de votre secteur).</p>
<p>Cette facture d'acompte déclenche la TVA sur le montant encaissé si vous êtes assujetti. Pour les auto-entrepreneurs sous franchise de TVA, elle suit les mêmes règles que vos autres factures : pas de TVA collectée, mention de l'article 293 B du CGI.</p>

<h2>FAQ : devis auto-entrepreneur</h2>
<p><strong>Un devis a-t-il une durée de validité légale ?</strong> Non, aucun texte ne l'impose. En pratique, indiquez une durée sur le document : 1 mois pour les prestations courantes, 3 mois pour les projets complexes. Passé ce délai, vous pouvez revoir vos tarifs sans justification.</p>
<p><strong>Un devis signé peut-il être modifié ?</strong> Oui, par accord mutuel formalisé par un avenant signé des deux parties. Sans avenant, le devis initial fait foi. Toute modification unilatérale est sans valeur juridique et peut entraîner un litige sur le prix définitif.</p>
<p><strong>Un auto-entrepreneur doit-il indiquer son SIRET sur un devis ?</strong> Oui, le SIRET est obligatoire sur tout document commercial émis par un professionnel, devis inclus, en application de l'article R. 123-237 du Code de commerce. L'absence de SIRET peut entraîner une amende administrative allant jusqu'à 750 EUR.</p>
    `.trim(),
  },
  {
    slug: 'logiciel-comptabilite-micro-entreprise',
    title: 'Logiciel de comptabilité pour micro-entreprise : les 5 meilleures solutions',
    excerpt: 'La micro-entreprise n\'impose qu\'un journal des recettes et un registre des achats. Mais un bon outil va plus loin : synchronisation bancaire, déclaration URSSAF, suivi de CA. Comparatif des 5 meilleures solutions en 2026.',
    date: '2026-12-07',
    readTime: 10,
    category: 'Comparatifs',
    keywords: ['logiciel comptabilité micro-entreprise', 'logiciel comptabilité micro-entrepreneur', 'meilleur logiciel comptabilité auto-entrepreneur', 'application comptabilité auto-entrepreneur gratuit'],
    content: `
<h2>Ce que la loi exige réellement d'une micro-entreprise</h2>
<p>En régime micro-entreprise, les obligations comptables sont réduites à deux documents obligatoires : un journal des recettes (toutes les sommes encaissées, dans l'ordre chronologique, avec le nom du client et le moyen de paiement) et, pour les activités d'achat-revente, un registre des achats. Pas de bilan, pas de compte de résultat, pas d'expert-comptable obligatoire.</p>
<p>Cette simplicité ne signifie pas qu'un outil de gestion est inutile. Dès que le chiffre d'affaires dépasse 20 000 EUR annuels ou que vous avez plus de 10 clients actifs, un logiciel réduit les risques d'erreur et vous aide à anticiper les déclarations URSSAF trimestrielles ou mensuelles.</p>

<h2>Les 5 logiciels les mieux adaptés à la micro-entreprise en 2026</h2>

<h3>1. Tiime - gratuit, pensé pour l'auto-entrepreneur</h3>
<p><a href="https://c3po.link/QsBurabSNE">Tiime</a> propose un plan entièrement gratuit qui couvre les besoins de base : facturation, devis, suivi des recettes. L'interface est conçue pour les non-comptables, avec un tableau de bord qui affiche le CA mensuel et le montant des cotisations URSSAF à prévoir. Le journal des recettes se génère automatiquement à partir des factures créées. Tiime est référencé par l'Ordre des Experts-Comptables, ce qui facilite le partage si vous prenez un comptable plus tard.</p>

<h3>2. Indy - comptabilité autonome à partir de 7 EUR/mois</h3>
<p><a href="https://www.indy.fr/?ae=2183">Indy</a> synchronise votre compte bancaire professionnel et catégorise les transactions automatiquement. Son module de déclaration URSSAF calcule les montants à déclarer chaque trimestre et pré-remplit les formulaires. Pour une micro-entreprise avec un compte bancaire dédié à l'activité, Indy élimine environ 2 heures de saisie manuelle par mois. Tarif : 7 EUR/mois pour le plan Starter, sans engagement annuel.</p>

<h3>3. Freebe - suivi TJM et rentabilité pour les freelances</h3>
<p><a href="https://www.freebe.me/?utm_source=facturationpro&utm_medium=affiliation&utm_campaign=blog">Freebe</a> va plus loin que la simple comptabilité : tableau de bord de rentabilité par client, suivi du taux journalier moyen sur 12 mois, alertes si le CA hebdomadaire s'éloigne de l'objectif annuel. Son plan gratuit inclut 3 clients actifs et 3 factures simultanées. Le plan Pro à 11,99 EUR/mois débloque les clients illimités, l'export comptable et la signature électronique des devis.</p>

<h3>4. Pennylane - quand l'activité se complexifie</h3>
<p><a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier">Pennylane</a> est surdimensionné pour une micro-entreprise débutante, mais adapté si vous avez plusieurs sources de revenus, des frais professionnels importants à suivre ou si vous envisagez de passer en EURL ou SASU. La synchronisation multi-comptes bancaires, les notes de frais et la collaboration directe avec un expert-comptable sont intégrées. Tarif : à partir de 26 EUR/mois.</p>

<h3>5. Shine - compte pro et comptabilité tout-en-un</h3>
<p><a href="https://c3po.link/nQR5AyKCjc">Shine</a> combine un compte bancaire professionnel (IBAN français, carte Mastercard Visa Business) et des outils de gestion : facturation, devis, suivi des dépenses, déclarations URSSAF guidées. Pour un auto-entrepreneur qui veut centraliser toutes ses opérations dans une seule application mobile, c'est l'option la plus pratique. Tarif : à partir de 7,90 EUR/mois.</p>

<h2>Faut-il un compte bancaire professionnel en micro-entreprise ?</h2>
<p>Légalement, un auto-entrepreneur avec un chiffre d'affaires inférieur à 10 000 EUR deux années consécutives peut utiliser son compte personnel. Au-delà de ce seuil, l'ouverture d'un compte bancaire dédié à l'activité est obligatoire depuis la loi PACTE du 22 mai 2019. En pratique, séparer les flux dès le premier euro simplifie le journal des recettes et évite les confusions fiscales lors d'un contrôle URSSAF.</p>

<h2>Comment choisir entre ces 5 options</h2>
<p>Tiime est le bon point de départ si votre chiffre d'affaires est inférieur à 20 000 EUR et que vous n'avez pas de frais professionnels à suivre. Indy convient dès que vous voulez automatiser les déclarations URSSAF et éviter la saisie manuelle. Freebe est préférable pour les freelances en mission longue qui veulent piloter leur rentabilité client par client. Pennylane prend le relais quand l'activité grossit ou que vous préparez un changement de statut juridique. Shine est le plus pratique si vous n'avez pas encore de compte bancaire professionnel et souhaitez éviter de multiplier les applications.</p>

<h2>Micro-entreprise et facturation électronique en 2027</h2>
<p>À partir du 1er septembre 2027, les micro-entrepreneurs assujettis à la TVA devront émettre leurs factures en format électronique via une Plateforme de Dématérialisation Partenaire (PDP) agréée par la DGFIP. Tiime, Indy et Pennylane ont confirmé leur conformité PDP dans leur roadmap publique 2026. Pour les auto-entrepreneurs sous franchise de TVA, l'obligation d'émission électronique ne s'applique pas immédiatement. L'obligation de réception des factures électroniques émises par leurs fournisseurs est en revanche active depuis le 1er septembre 2026.</p>

<h2>FAQ : comptabilité micro-entreprise</h2>
<p><strong>Dois-je faire une liasse fiscale en micro-entreprise ?</strong> Non. En régime micro, vous déclarez votre chiffre d'affaires sur le formulaire 2042-C-PRO. L'administration applique un abattement forfaitaire de 50 % pour les services et de 71 % pour les ventes, sans liasse fiscale ni bilan.</p>
<p><strong>Puis-je déduire mes dépenses en micro-entreprise ?</strong> Non. L'abattement forfaitaire remplace la déduction des charges réelles. Si vos dépenses professionnelles dépassent cet abattement (cas d'un artisan avec beaucoup de matériaux), le régime réel simplifié peut être plus avantageux.</p>
<p><strong>Un logiciel de comptabilité remplace-t-il un expert-comptable ?</strong> Pour une micro-entreprise standard (un seul secteur d'activité, pas de TVA, pas de salariés), un logiciel comme Tiime ou Indy couvre 95 % des besoins sans expert-comptable. Un comptable devient utile lors d'un changement de régime, d'un contrôle fiscal ou d'un dépassement du seuil entraînant une sortie du régime micro.</p>
    `.trim(),
  },

  {
    slug: 'facture-acompte-auto-entrepreneur',
    title: 'Facture d\'acompte auto-entrepreneur : mentions, TVA et exemple chiffré',
    excerpt: 'Mentions d\'une facture d\'acompte, mention de TVA en franchise (art. 293 B puis CIBS en 2027), exigibilité de la TVA et exemple : acompte de 30 % sur 1 000 € HT, solde de 700 € HT.',
    date: '2026-12-15',
    readTime: 7,
    category: 'Juridique',
    keywords: ['facture acompte auto entrepreneur', 'facture d\'acompte mentions', 'facture de solde', 'TVA sur acompte'],
    image: '/blog/facture-acompte-auto-entrepreneur.svg',
    metaTitle: 'Facture d\'acompte auto-entrepreneur : mentions et TVA',
    metaDescription: 'Facture d\'acompte : mentions, TVA exigible dès l\'acompte, mention en franchise (293 B) et exemple chiffré : acompte 30 % sur 1 000 € HT, solde 700 €.',
    content: `
<h2>En bref</h2>
<p>Une facture d'acompte porte la mention « facture d'acompte », un numéro dans la même suite chronologique que vos autres factures, la référence du devis et le montant encaissé. Un auto-entrepreneur en franchise en base de TVA (seuil de 37 500 € de chiffre d'affaires pour les prestations de services en 2026) écrit « TVA non applicable, article 293 B du CGI » ; pour un prestataire redevable de la TVA, la facture d'acompte rend la TVA exigible (service-public.fr).</p>

<h2>Quand émettre une facture d'acompte</h2>
<p>Vous émettez une facture d'acompte quand un client verse une partie du prix avant la fin de la mission : à la signature du devis, au démarrage ou à la commande de matériel. Le Portail Auto-Entrepreneur (page mise à jour le 23/04/2026) cite des usages de 20 %, 30 % ou 50 % du prix et précise qu'aucune règle légale ne fixe le pourcentage. Le montant de l'acompte s'écrit dans le devis signé par le client.</p>
<p>La facture d'acompte se distingue du devis, qui est une proposition de prix sans paiement. Pour la différence entre les deux documents, voir <a href="/blog/devis-vs-facture-difference">devis ou facture : la différence</a>.</p>

<h2>Les mentions à porter sur la facture d'acompte</h2>
<p>La facture d'acompte reprend les mentions d'une facture ordinaire, listées par justice.fr (fiche mise à jour le 06/11/2025), plus quelques éléments propres à l'acompte :</p>
<ul>
<li>la mention « facture d'acompte » (Indy, Pennylane et le Portail Auto-Entrepreneur la citent comme obligatoire) ;</li>
<li>un numéro unique, dans la suite chronologique de toutes vos factures, sans trou ni doublon ;</li>
<li>la date d'émission et, à la place de la date de la prestation, la date à laquelle l'acompte est versé (justice.fr) ;</li>
<li>votre identité (nom, SIREN, adresse, mention « EI » ou « entrepreneur individuel » pour une entreprise individuelle) et celle du client ;</li>
<li>le numéro du devis ou du bon de commande auquel l'acompte se rapporte ;</li>
<li>la description de la prestation, le montant de l'acompte, et si possible le prix total et le solde restant ;</li>
<li>le montant hors taxe, le taux et le montant de TVA, puis le total TTC, si vous êtes redevable de la TVA ;</li>
<li>les conditions de paiement : date d'échéance, taux des pénalités de retard et indemnité forfaitaire de recouvrement de 40 € pour un client professionnel.</li>
</ul>
<p>La liste complète des mentions d'une facture figure dans notre page <a href="/blog/mentions-obligatoires-facture-france">mentions obligatoires d'une facture</a>, et dans <a href="/blog/mentions-obligatoires-facture-auto-entrepreneur">celle consacrée à l'auto-entrepreneur</a>.</p>

<h2>La mention de TVA en franchise en base</h2>
<p>En 2026, la franchise en base de TVA s'applique tant que le chiffre d'affaires de l'année précédente reste sous 37 500 € pour les prestations de services et les professions libérales (tolérance à 41 250 € dans l'année en cours), et sous 85 000 € pour les activités de vente (tolérance à 93 500 €), d'après service-public.fr (fiche vérifiée le 01/01/2026). La facture porte alors « TVA non applicable, article 293 B du CGI », sans ligne de TVA.</p>
<p>À partir du 1er janvier 2027, cette mention devient « TVA non applicable, article L. 223-3 du CIBS » : l'ordonnance n° 2025-1247 du 17/12/2025 recodifie les règles de TVA dans le code des impositions sur les biens et services à cette date (impots.gouv.fr, page modifiée le 14/10/2026).</p>

<h2>La TVA sur un acompte</h2>
<p>Si vous facturez la TVA, l'acompte la rend exigible. D'après la fiche de service-public.fr sur les dates d'exigibilité (vérifiée le 25/09/2026), la TVA d'une prestation de services devient exigible « au moment où le prix, ou même les acomptes et avances sont encaissés », et l'émission d'une facture d'acompte pour un service « entraîne toujours l'exigibilité de la TVA ». Pour une livraison de biens, la TVA due sur l'acompte devient exigible dès son encaissement. La TVA de l'acompte n'attend donc pas la fin de la mission : confirmez avec votre service des impôts la période de déclaration à retenir. Le régime simplifié de TVA et sa déclaration annuelle CA12 disparaissent au 1er janvier 2027 : voir <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin de la CA12 et le calendrier des déclarations</a>.</p>
<p>La même fiche mentionne une option pour la TVA sur les débits en cas d'activité mixte. Pour le taux applicable à votre activité, voir <a href="/blog/tva-auto-entrepreneur-guide">TVA et auto-entrepreneur</a>.</p>

<h2>Exemple chiffré : acompte de 30 % sur 1 000 € HT</h2>
<p>Une prestation de 1 000 € HT, soit 1 200 € TTC à 20 %, avec un acompte de 30 % :</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Document</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">HT</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">TVA 20 %</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">TTC</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Facture d'acompte (30 %)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">300 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">60 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">360 €</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Facture finale : total de la prestation</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">1 000 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">200 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">1 200 €</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Moins l'acompte déjà versé</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">- 300 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">- 60 €</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">- 360 €</td></tr>
<tr><td style="padding:8px;"><strong>Solde à payer</strong></td><td style="padding:8px;">700 €</td><td style="padding:8px;">140 €</td><td style="padding:8px;"><strong>840 €</strong></td></tr>
</tbody></table>
<p>Pennylane donne le même calcul sur sa fiche (mise à jour le 09/10/2025) : pour 1 000 € HT avec un acompte de 300 € HT, la TVA sur l'acompte est de 60 € à 20 % et de 30 € à 10 %. En franchise en base de TVA, le calcul se réduit aux montants nets : 1 000 € de prestation, 300 € d'acompte, 700 € de solde, sans colonne de TVA.</p>

<h2>La facture de solde</h2>
<p>La facture finale reprend le total de la prestation, déduit l'acompte déjà versé et fait apparaître le solde à payer, sans refacturer deux fois le même montant (Portail Auto-Entrepreneur, 23/04/2026). Indiquez la référence de la facture d'acompte sur la facture finale : la comptabilité et le client retrouvent ainsi le montant déjà encaissé. Les deux factures gardent leur propre numéro dans la suite chronologique.</p>

<h2>Logiciel de facturation et acomptes</h2>
<p>Avant de choisir un outil, vérifiez qu'il crée une facture d'acompte puis déduit son montant sur la facture finale. Pennylane indique sur sa fiche pratique (09/10/2025) que l'on peut y saisir des factures d'acompte et créer des factures intermédiaires, dites de situation, depuis le module de devis ; la page ne détaille pas le lien automatique entre l'acompte et la facture finale, à tester pendant l'essai. Notre <a href="/blog/pennylane-avis-test-complet">avis sur Pennylane</a> détaille les offres, et le <a href="/comparatif">comparatif des logiciels de facturation</a> compare les outils pour indépendants. Lien partenaire : <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener" target="_blank">essayer Pennylane</a> (facturationpro.com reçoit une commission si vous vous abonnez).</p>
<p>Depuis le 1er septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques ; l'émission devient obligatoire pour les micro-entreprises le 1er septembre 2027 (Portail Auto-Entrepreneur). Les factures d'acompte entre entreprises suivent le même calendrier que les autres factures : voir <a href="/blog/facturation-electronique-auto-entrepreneur-2027">facture électronique et auto-entrepreneur en 2027</a>.</p>

<h2>FAQ : facture d'acompte pour un auto-entrepreneur</h2>
<p><strong>Quel pourcentage d'acompte demander à un client ?</strong><br/>Aucune règle légale ne fixe le pourcentage. Le Portail Auto-Entrepreneur (23/04/2026) cite des usages de 20 %, 30 % ou 50 %. Le pourcentage et le calendrier de paiement s'écrivent dans le devis signé.</p>
<p><strong>Quelle mention de TVA mettre sur la facture d'acompte d'un micro-entrepreneur ?</strong><br/>En franchise en base de TVA, la facture porte « TVA non applicable, article 293 B du CGI » jusqu'au 31 décembre 2026. À partir du 1er janvier 2027, la mention devient « TVA non applicable, article L. 223-3 du CIBS » (impots.gouv.fr, page modifiée le 14/10/2026).</p>
<p><strong>La TVA est-elle due sur un acompte ?</strong><br/>Oui, si vous êtes redevable de la TVA : pour une prestation de services, service-public.fr (fiche vérifiée le 25/09/2026) indique que la TVA devient exigible quand les acomptes sont encaissés et que la facture d'acompte entraîne toujours l'exigibilité. En franchise en base de TVA, vous n'en facturez pas.</p>
<p><strong>Comment établir la facture de solde ?</strong><br/>Elle indique le total de la prestation, déduit l'acompte déjà versé, puis fait apparaître le solde. Pour 1 000 € HT avec 300 € HT d'acompte, le solde HT est de 700 €. Citez le numéro de la facture d'acompte.</p>
<p><strong>La facture d'acompte a-t-elle un numéro à part ?</strong><br/>Non. Elle prend le numéro suivant dans la suite chronologique unique de vos factures, sans trou ni doublon (justice.fr, fiche mise à jour le 06/11/2025).</p>
<p><strong>Faut-il une facture électronique pour un acompte en 2027 ?</strong><br/>L'émission de factures électroniques devient obligatoire pour les micro-entreprises le 1er septembre 2027 (Portail Auto-Entrepreneur) : la facture d'acompte suit le calendrier des autres factures entre entreprises.</p>

<p><em>Sources : <a href="https://www.justice.fr/fiche/mentions-obligatoires-facture" rel="noopener" target="_blank">justice.fr, mentions obligatoires d'une facture</a> (06/11/2025) ; <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F31412" rel="noopener" target="_blank">service-public.fr, dates d'exigibilité de la TVA</a> (vérifiée le 25/09/2026) ; <a href="https://www.service-public.gouv.fr/entreprendre/vosdroits/F21746" rel="noopener" target="_blank">service-public.fr, franchise en base de TVA</a> (vérifiée le 01/01/2026) ; <a href="https://www.portail-autoentrepreneur.fr/academie/gestion-auto-entreprise/facturation/facture-acompte" rel="noopener" target="_blank">Portail Auto-Entrepreneur, facture d'acompte</a> (23/04/2026) ; <a href="https://www.impots.gouv.fr/professionnel/questions/je-suis-micro-entrepreneur-ou-la-tete-dune-micro-entreprise-ai-je-des" rel="noopener" target="_blank">impots.gouv.fr, obligations déclaratives du micro-entrepreneur</a> (modifiée le 14/10/2026) ; <a href="https://www.pennylane.com/fr/fiches-pratiques/facturation/factureacompte" rel="noopener" target="_blank">Pennylane, facture d'acompte</a> (09/10/2025) ; <a href="https://www.indy.fr/guide/facturation/suivi-facturation/facturation-acompte/" rel="noopener" target="_blank">Indy, facturation d'acompte</a> (page consultée le 15/12/2026). Pages lues les 14 et 15/12/2026. Règles susceptibles d'évoluer : vérifiez auprès de votre service des impôts.</em></p>
`.trim(),
  },
  {
    slug: 'facture-d-avoir-mentions-tva',
    title: "Facture d'avoir : mentions obligatoires, TVA et exemple",
    excerpt: "Quand émettre une facture d'avoir, quelles mentions y inscrire, comment traiter la TVA (y compris en franchise auto-entrepreneur) et combien de temps la conserver.",
    date: '2026-12-22',
    readTime: 5,
    category: 'Guides',
    keywords: ["facture d'avoir", 'avoir sur facture', 'note de crédit', "mentions facture d'avoir", "avoir auto-entrepreneur"],
    image: '/blog/facture-d-avoir-mentions-tva.svg',
    metaTitle: "Facture d'avoir : mentions, TVA et modèle 2026",
    metaDescription: "Facture d'avoir : quand l'émettre, mentions obligatoires, TVA, avoir total ou partiel et conservation de 10 ans. Guide pour freelances et auto-entrepreneurs.",
    content: `
<h2>Facture d'avoir : définition</h2>
<p>Une facture d'avoir (ou note de crédit) est un document comptable qui annule ou corrige, en totalité ou en partie, une facture déjà émise. Une facture émise ne se modifie pas : l'avoir est une nouvelle pièce, rattachée à la facture d'origine, qui permet de la rectifier de façon régulière.</p>
<h2>Quand émettre un avoir</h2>
<ul>
<li><strong>Erreur sur la facture initiale</strong> : prix, quantité, taux de TVA ou identité du client erronés.</li>
<li><strong>Retour de marchandises ou prestation non fournie</strong> : le client est remboursé ou son compte est crédité.</li>
<li><strong>Geste commercial</strong> : remise accordée après l'émission de la facture.</li>
<li><strong>Annulation de la vente ou résiliation du contrat</strong> : l'avoir est alors total.</li>
</ul>
<p>Aucun délai légal n'est fixé pour établir un avoir, mais il est conseillé de l'émettre rapidement pour garder des écritures cohérentes.</p>
<h2>Mentions à faire figurer sur un avoir</h2>
<p>L'avoir est assimilé à une facture : il reprend les <a href="/blog/mentions-obligatoires-facture-france">mentions obligatoires d'une facture</a> et suit la même numérotation chronologique et continue. Ajoutez en plus :</p>
<ul>
<li>le mot « avoir » de façon visible ;</li>
<li>le numéro et la date de la facture d'origine ;</li>
<li>le motif de l'avoir ;</li>
<li>les montants au négatif (ou la mention « à déduire » à la place de « à payer »).</li>
</ul>
<h2>Avoir total ou partiel</h2>
<ul>
<li><strong>Avoir total</strong> : même montant que la facture, qui est entièrement annulée. Si la vente a bien lieu, une nouvelle facture correcte est émise.</li>
<li><strong>Avoir partiel</strong> : seule la différence est créditée (une remise de 200 € sur une facture de 1 200 €, par exemple).</li>
</ul>
<h2>TVA et auto-entrepreneur</h2>
<p>L'avoir reprend le régime de TVA de la facture d'origine. Si votre facture comporte de la TVA, l'avoir la régularise au même taux. Si vous êtes en franchise en base de TVA, votre facture d'origine porte la mention « TVA non applicable, art. 293 B du CGI » et l'avoir ne comporte pas de TVA non plus. Pour les seuils et le fonctionnement, voir le <a href="/blog/tva-auto-entrepreneur-guide">guide de la TVA pour auto-entrepreneur</a>.</p>
<h2>Conservation</h2>
<p>L'avoir est une pièce comptable : conservez-le au moins 10 ans, comme les factures. Il doit aussi être enregistré en comptabilité comme tout autre document.</p>
<h2>Avoir et facturation électronique</h2>
<p>À partir du 1er septembre 2026, les entreprises assujetties à la TVA reçoivent leurs factures électroniques via une plateforme agréée. L'avoir suit le même circuit que la facture : un logiciel qui génère l'avoir en lien avec la facture d'origine évite les erreurs de rattachement. Pour choisir, voir le <a href="/comparatif">comparatif des logiciels de facturation</a> et notre guide des <a href="/blog/erreurs-facturation-freelance">erreurs de facturation à éviter</a>.</p>
<h2>Questions fréquentes</h2>
<h3>Peut-on modifier une facture déjà envoyée ?</h3>
<p>Non. Une facture émise se corrige par un avoir, éventuellement suivi d'une nouvelle facture.</p>
<h3>Un avoir est-il obligatoire pour rembourser un client ?</h3>
<p>Oui, dès lors que la facture d'origine a été émise : l'avoir prouve la modification ou l'annulation de la vente.</p>
<h3>Quelle différence entre un avoir et un devis ?</h3>
<p>Le devis précède la prestation, l'avoir la corrige après facturation. Voir la <a href="/blog/devis-vs-facture-difference">différence entre devis et facture</a>.</p>
`.trim(),
  },
  {
    slug: 'fin-ca12-regime-simplifie-tva-2027',
    title: 'Régime simplifié de TVA : fin de la CA12 au 1er janvier 2027',
    excerpt: 'Le régime simplifié de TVA est supprimé le 1er janvier 2027 : calendrier daté, tableau avant et après, entreprises concernées, dernière CA12 le 4 mai 2027 et première CA3.',
    date: '2026-12-24',
    readTime: 9,
    category: 'Guides',
    keywords: ['régime simplifié tva', 'fin régime simplifié tva', 'CA12', 'dernière CA12', 'CA3', 'régime réel normal TVA 2027'],
    image: '/blog/fin-ca12-regime-simplifie-tva-2027.svg',
    metaTitle: 'Fin de la CA12 : régime simplifié de TVA',
    metaDescription: 'Régime simplifié de TVA supprimé au 1er janvier 2027 : dernière CA12 le 4 mai 2027, première CA3, seuils trimestriel et mensuel, qui est concerné.',
    content: `
<h2>En bref</h2>
<p>Le régime simplifié de TVA est supprimé le 1er janvier 2027 (article 38 de la loi de finances pour 2025) : les entreprises qui déposaient la déclaration annuelle CA12 passent au régime réel normal et déposent la CA3, trimestrielle par défaut (impots.gouv.fr, 22/09/2026). La dernière CA12, pour un exercice clos le 31 décembre 2026, est à déposer au plus tard le 4 mai 2027 ; la franchise en base de TVA n'est pas concernée.</p>

<h2>Ce qui change au 1er janvier 2027</h2>
<p>Après la suppression, il ne reste que deux régimes de TVA : la franchise en base et le régime réel normal (service-public.fr, fiche sur la déclaration de TVA, vérifiée le 06/11/2026). Le tableau compare les règles du régime simplifié, valables jusqu'au 31 décembre 2026, et celles du régime réel normal applicable ensuite.</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Point</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Jusqu'au 31/12/2026 (régime simplifié)</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">À partir du 01/01/2027 (régime réel normal)</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Déclaration</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">CA12 annuelle (formulaire 3517-S)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">CA3 (formulaire 3310-CA3), trimestrielle par défaut, mensuelle selon le chiffre d'affaires ou sur option</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Acomptes</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">55 % de la TVA de l'année précédente en juillet, 40 % en décembre, solde à la CA12</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Pas d'acompte en juillet ni en décembre 2027 pour un exercice calé sur l'année civile</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Paiement</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Deux acomptes puis le solde au dépôt de la CA12</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">À chaque CA3, au dépôt de la déclaration</td></tr>
<tr><td style="padding:8px;">Dépôt</td><td style="padding:8px;">Téléprocédure obligatoire, au plus tard le 2e jour ouvré suivant le 1er mai pour un exercice civil</td><td style="padding:8px;">Téléprocédure obligatoire, entre le 15 et le 24 du mois suivant la période, date exacte dans l'espace professionnel</td></tr>
</tbody></table>
<p>Sources du tableau : service-public.fr (fiche vérifiée le 06/11/2026), impots.gouv.fr (actualité du 22/09/2026, modifiée le 23/09/2026). La page de service-public.fr et la notice du formulaire 3310-CA3 lues le 24/12/2026 énoncent encore la limite de 4 000 € de TVA annuelle pour déclarer chaque trimestre ; pour les déclarations de 2027, l'actualité d'impots.gouv.fr du 22/09/2026 fixe les seuils décrits plus bas.</p>

<h2>Calendrier daté</h2>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Date</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Échéance</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Décembre 2026</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Dernier acompte de 40 % de la TVA de l'exercice précédent (service-public.fr)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">1er janvier 2027</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Le régime simplifié de TVA est supprimé</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">15 au 26 avril 2027</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Dépôt et paiement de la CA3 mensuelle ou trimestrielle, à la date indiquée dans l'espace professionnel (calendrier fiscal d'avril 2027) ; pour un exercice civil, la première CA3 porte sur janvier ou sur le 1er trimestre 2027</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">30 avril 2027</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">CA12E d'un exercice clos le 31 janvier 2027 (calendrier fiscal d'avril 2027)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;"><strong>4 mai 2027</strong></td><td style="padding:8px;border-bottom:1px solid #e5e7eb;"><strong>Dernière CA12 pour un exercice clos le 31 décembre 2026</strong> (impots.gouv.fr, 22/09/2026)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Juillet 2027</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Acompte non dû pour un exercice civil et pour un exercice clos de janvier à juin 2027 ; dû pour un exercice clos de juillet à novembre 2027 si la TVA exigible de l'exercice précédent dépasse 1 000 €</td></tr>
<tr><td style="padding:8px;">Décembre 2027</td><td style="padding:8px;">Acompte non dû</td></tr>
</tbody></table>
<p>Le 4 mai 2027 correspond au deuxième jour ouvré suivant le 1er mai, qui tombe un samedi en 2027. Pour un exercice clos entre janvier et novembre 2027, la dernière CA12 est due dans les 3 mois de la clôture, puis la première CA3 porte sur le premier mois ou trimestre suivant la clôture (impots.gouv.fr, 22/09/2026).</p>

<h2>Qui est concerné</h2>
<ul>
<li><strong>Les redevables du régime simplifié.</strong> Jusqu'au 31/12/2026, ce régime s'applique de plein droit entre le seuil de la franchise en base et 945 000 € de chiffre d'affaires hors taxe pour la vente de biens (1 040 000 € en seuil majoré), 286 000 € pour les prestations de services (323 000 € en seuil majoré), avec moins de 15 000 € de TVA annuelle (service-public.fr, fiche vérifiée le 06/11/2026) ; il peut aussi être choisi sur option. La page economie.gouv.fr du 27/05/2026 affiche encore les anciens seuils de 840 000 € et 254 000 €.</li>
<li><strong>Les micro-entrepreneurs qui ont opté pour la TVA ou dépassé les seuils de la franchise.</strong> Le Portail Auto-Entrepreneur (mis à jour le 03/12/2026) indique que les auto-entrepreneurs concernés passent automatiquement au régime réel normal, sans démarche, et déposent des CA3.</li>
<li><strong>Pas les exploitants agricoles.</strong> Les exploitants relevant du régime simplifié de l'agriculture (RSA) ou du remboursement forfaitaire agricole ne sont pas concernés (impots.gouv.fr, 22/09/2026).</li>
<li><strong>Pas les entreprises en franchise en base de TVA.</strong> Le Portail Auto-Entrepreneur précise que la franchise en base n'est pas concernée par ce changement.</li>
</ul>

<h2>Trimestrielle ou mensuelle : les seuils de 2027</h2>
<p>La CA3 est trimestrielle quand le chiffre d'affaires, majoré des acquisitions taxables, n'a pas dépassé 1 000 000 € l'année précédente et ne dépasse pas 1 100 000 € l'année en cours. Au-delà de ces seuils, la déclaration est mensuelle d'office (impots.gouv.fr, 22/09/2026). L'administration se fonde sur le chiffre d'affaires de la dernière déclaration annuelle ; sans déclaration annuelle disponible, le rythme trimestriel s'applique (Legifiscal, MoneyVox du 08/10/2026). Une entreprise sous les seuils peut demander le rythme mensuel par la messagerie sécurisée de l'espace professionnel, avec effet au premier jour du trimestre civil suivant (Portail Auto-Entrepreneur, 03/12/2026).</p>
<p>Le détail du remplissage de la déclaration figure dans notre page <a href="/blog/declaration-ca3-comment-la-remplir">déclaration CA3 : comment la remplir, ligne par ligne</a>.</p>

<h2>Effet sur la trésorerie en 2027</h2>
<p>Les acomptes de juillet et de décembre disparaissent pour un exercice civil, et la TVA se règle à chaque dépôt de CA3. En avril 2027, l'entreprise à l'année civile dépose la CA3 du 1er trimestre entre le 15 et le 26 avril, puis la dernière CA12 au plus tard le 4 mai : deux paiements de TVA en moins de trois semaines.</p>

<h2>Franchise en base et régime simplifié : deux régimes distincts</h2>
<p>La franchise en base dispense de déclarer et de facturer la TVA ; le régime simplifié, lui, concerne des entreprises qui facturent la TVA et la déclarent une fois par an. Les seuils de la franchise sont de 37 500 € pour les prestations de services et 85 000 € pour la vente de biens, avec des tolérances de 41 250 € et 93 500 € l'année en cours (service-public.fr, fiche vérifiée le 01/01/2026). Le Portail Auto-Entrepreneur (03/12/2026) les indique inchangés pour 2027, la loi de finances 2027 étant encore en discussion à cette date. Un auto-entrepreneur qui dépasse ces seuils facture la TVA et entre dans le régime réel normal.</p>
<p>La mention de TVA des factures en franchise change de référence légale au 1er janvier 2027 (impots.gouv.fr, page modifiée le 14/10/2026) ; l'ancienne référence au CGI reste acceptée jusqu'au 30 juin 2028 d'après le Portail Auto-Entrepreneur. Voir <a href="/blog/tva-auto-entrepreneur-guide">TVA et auto-entrepreneur</a> et <a href="/blog/facture-acompte-auto-entrepreneur">facture d'acompte et mention de TVA</a>.</p>

<h2>Marche à suivre avant le 4 mai 2027</h2>
<ol>
<li>Vérifier dans l'espace professionnel d'impots.gouv.fr le régime de TVA et le rythme de déclaration affichés pour 2027.</li>
<li>Choisir le rythme mensuel par la messagerie sécurisée si l'entreprise le préfère, sachant que l'effet commence au trimestre civil suivant.</li>
<li>Tenir la TVA collectée et la TVA déductible par mois ou par trimestre, et non plus sur l'année.</li>
<li>Déposer la dernière CA12 avant le 4 mai 2027 pour un exercice clos le 31 décembre 2026.</li>
<li>Vérifier que le logiciel de comptabilité ou l'expert-comptable prépare la CA3 : les offres de plusieurs éditeurs sont comparées dans <a href="/blog/declaration-ca3-comment-la-remplir">notre page sur la CA3</a>.</li>
<li>Prévoir l'échéance suivante : l'émission de factures électroniques devient obligatoire pour les micro-entreprises le 1er septembre 2027 (Portail Auto-Entrepreneur), voir <a href="/blog/facturation-electronique-auto-entrepreneur-2027">facture électronique et auto-entrepreneur en 2027</a>.</li>
</ol>
<p>Pour choisir un outil de facturation et de comptabilité, consultez le <a href="/comparatif">comparatif des logiciels de facturation</a>, le <a href="/guide/facturation-freelance-france-guide-complet">guide de la facturation freelance</a> et le <a href="/outils/modele-facture">modèle de facture gratuit</a> ; la page d'<a href="/">accueil</a> du site présente les logiciels comparés.</p>

<h2>FAQ : fin du régime simplifié de TVA</h2>
<p><strong>Quand le régime simplifié de TVA est-il supprimé ?</strong><br/>Le 1er janvier 2027, en application de l'article 38 de la loi de finances pour 2025 (impots.gouv.fr, actualité du 22/09/2026). Il est remplacé par le régime réel normal.</p>
<p><strong>Quelle est la date limite de la dernière CA12 ?</strong><br/>Le 4 mai 2027 au plus tard pour un exercice clos le 31 décembre 2026 (impots.gouv.fr, 22/09/2026). Pour un exercice clos entre janvier et novembre 2027, la CA12 est due dans les 3 mois de la clôture.</p>
<p><strong>Un auto-entrepreneur en franchise en base de TVA est-il concerné ?</strong><br/>Non. Le Portail Auto-Entrepreneur (03/12/2026) indique que les entreprises en franchise en base ne sont pas concernées. Un auto-entrepreneur qui facture la TVA au régime simplifié passe au régime réel normal sans démarche.</p>
<p><strong>La CA3 sera-t-elle mensuelle ou trimestrielle ?</strong><br/>Trimestrielle par défaut si le chiffre d'affaires, majoré des acquisitions taxables, reste sous 1 000 000 € l'année précédente et 1 100 000 € l'année en cours ; mensuelle au-delà, ou sur option par la messagerie sécurisée (impots.gouv.fr, 22/09/2026).</p>
<p><strong>Faut-il encore verser des acomptes en 2027 ?</strong><br/>Pas pour un exercice calé sur l'année civile : l'acompte de juillet 2027 n'est pas dû, celui de décembre 2027 non plus. Pour un exercice clos de juillet à novembre 2027, l'acompte de juillet est dû si la TVA exigible de l'exercice précédent dépasse 1 000 € (impots.gouv.fr, 22/09/2026).</p>
<p><strong>Faut-il changer de logiciel pour déposer la CA3 ?</strong><br/>La CA3 se télédéclare dans l'espace professionnel d'impots.gouv.fr ou par un logiciel ; aucun changement de logiciel n'est exigé. Les fonctions de préparation de la CA3 de plusieurs logiciels sont vérifiées dans notre page sur la <a href="/blog/declaration-ca3-comment-la-remplir">déclaration CA3</a>.</p>

<p><em>Sources : <a href="https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027" rel="noopener" target="_blank">impots.gouv.fr, le régime simplifié d'imposition à la TVA est supprimé à compter du 1er janvier 2027</a> (publiée le 22/09/2026, modifiée le 23/09/2026) ; <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23566" rel="noopener" target="_blank">service-public.fr, déclarer et payer la TVA</a> (vérifiée le 06/11/2026) ; <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F21746" rel="noopener" target="_blank">service-public.fr, franchise en base de TVA</a> (vérifiée le 01/01/2026) ; <a href="https://www.impots.gouv.fr/calendrier-fiscal/2027-04" rel="noopener" target="_blank">impots.gouv.fr, calendrier fiscal d'avril 2027</a> ; <a href="https://www.economie.gouv.fr/entreprises/gerer-sa-fiscalite-et-ses-impots/autres-impots-et-taxes/tva-quels-sont-les-differents-regimes-dimposition" rel="noopener" target="_blank">economie.gouv.fr, les régimes d'imposition à la TVA</a> (27/05/2026, seuils antérieurs à 2026) ; <a href="https://www.impots.gouv.fr/professionnel/questions/je-suis-micro-entrepreneur-ou-la-tete-dune-micro-entreprise-ai-je-des" rel="noopener" target="_blank">impots.gouv.fr, obligations déclaratives du micro-entrepreneur</a> (modifiée le 14/10/2026) ; <a href="https://www.portail-autoentrepreneur.fr/academie/statut-auto-entrepreneur/changements-auto-entrepreneur" rel="noopener" target="_blank">Portail Auto-Entrepreneur, changements en 2027</a> (03/12/2026) ; <a href="https://www.legifiscal.fr/actualites-fiscales/4655-tva-fin-regime-simplifie-1er-janvier-2027-mode-emploi.html" rel="noopener" target="_blank">Legifiscal, fin du régime simplifié, mode d'emploi</a> ; <a href="https://www.moneyvox.fr/banque-pro/actualites/110678/le-regime-simplifie-imposition-a-la-tva-supprime-au-1er-janvier-2027-ce-qui-change-pour-les-pros" rel="noopener" target="_blank">MoneyVox</a> (08/10/2026). Pages lues les 23 et 24/12/2026. Fiche entreprendre.service-public.gouv.fr A19171 non relue directement (accès refusé à l'outil de lecture). Règles susceptibles d'évoluer : vérifiez dans votre espace professionnel.</em></p>
`.trim(),
  },
  {
    slug: 'declaration-ca3-comment-la-remplir',
    title: 'Déclaration CA3 : comment la remplir, ligne par ligne',
    excerpt: 'Déclaration CA3 (formulaire 3310-CA3) : lignes du cadre A et du cadre B, calcul de la TVA due ou du crédit, deux exemples chiffrés et logiciels qui préparent la CA3.',
    date: '2026-12-24',
    readTime: 10,
    category: 'Guides',
    keywords: ['ca3', 'déclaration ca3', 'comment remplir ca3', 'formulaire 3310-CA3', 'déclaration de TVA', 'logiciel déclaration TVA'],
    image: '/blog/declaration-ca3-comment-la-remplir.svg',
    metaTitle: 'Déclaration CA3 : comment la remplir',
    metaDescription: 'Déclaration CA3 (3310-CA3) : lignes A1, 16, 23, TD, 28, crédit de TVA, deux exemples chiffrés et les logiciels qui préparent la CA3, sources DGFiP.',
    content: `
<h2>En bref</h2>
<p>La CA3 (formulaire 3310-CA3) est la déclaration de TVA du régime réel normal : elle se dépose en ligne, chaque mois ou chaque trimestre, et la TVA due est égale à la TVA brute (ligne 16) moins la TVA déductible (ligne 23), d'après la notice de la DGFiP lue le 24/12/2026. Elle remplace la CA12 pour les entreprises du régime simplifié à partir du 1er janvier 2027 (impots.gouv.fr, 22/09/2026).</p>

<h2>Qui dépose une CA3</h2>
<p>La CA3 concerne les entreprises au régime réel normal de TVA. À partir de 2027, ce régime s'applique aussi aux entreprises qui étaient au régime simplifié et déposaient la CA12 : le calendrier et les seuils sont détaillés dans <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin du régime simplifié de TVA au 1er janvier 2027</a>. Une entreprise en franchise en base de TVA ne dépose pas de CA3 (impots.gouv.fr, obligations déclaratives du micro-entrepreneur).</p>

<h2>Rythme, dépôt et paiement</h2>
<ul>
<li><strong>Télédéclaration obligatoire.</strong> Le dépôt se fait par EDI (logiciel ou prestataire) ou par EFI (espace professionnel d'impots.gouv.fr avec certificat numérique), et le paiement se fait en ligne ; la somme est prélevée au plus tôt à la date d'échéance (notice 3310-NOT-CA3-SD).</li>
<li><strong>Date.</strong> Entre le 15 et le 24 du mois suivant la période, la date exacte figurant dans l'espace professionnel (service-public.fr, fiche vérifiée le 06/11/2026). Le calendrier fiscal d'avril 2027 indique un dépôt et un paiement entre le 15 et le 26 avril 2027.</li>
<li><strong>Rythme en 2027.</strong> Trimestriel jusqu'à 1 000 000 € de chiffre d'affaires l'année précédente et 1 100 000 € l'année en cours, mensuel au-delà ou sur option (impots.gouv.fr, 22/09/2026). La notice lue le 24/12/2026 mentionne encore la limite de 4 000 € de TVA annuelle, qui précède cette réforme.</li>
<li><strong>Une déclaration par période.</strong> La notice interdit de cumuler plusieurs mois ou plusieurs trimestres ; une période sans opération se déclare « Néant ».</li>
</ul>

<h2>Cadre A : montant des opérations</h2>
<p>Le cadre A reprend le chiffre d'affaires hors TVA de la période. Lignes les plus utilisées d'après la notice 3310-NOT-CA3-SD de la DGFiP :</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Ligne</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Contenu</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">A1</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Montant hors TVA des opérations taxables qui constituent le chiffre d'affaires : ventes de biens, prestations de services, travaux immobiliers</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">A2</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Opérations taxables particulières hors chiffre d'affaires courant : cessions d'immobilisations, autoliquidations, droits d'auteur soumis à retenue</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">A3</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Achats de prestations de services à un prestataire non établi en France, imposables en France</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">B2</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Acquisitions intracommunautaires taxables, hors TVA</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">B5</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Correctifs du chiffre d'affaires (rabais, avoirs), sans montant négatif</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">E1, E2</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Opérations non taxées : exportations hors UE (E1), autres opérations non taxées du chiffre d'affaires (E2)</td></tr>
<tr><td style="padding:8px;">F2</td><td style="padding:8px;">Livraisons intracommunautaires exonérées à un assujetti</td></tr>
</tbody></table>
<p>Les autres lignes (A4, A5, B1, B3, B4, E3 à E6, F1, F3 à F9) correspondent à des importations, régimes douaniers, produits pétroliers ou cas particuliers ; la notice les détaille.</p>

<h2>Cadre B : décompte de la TVA</h2>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Ligne</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Contenu</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">08, 09, 9B</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Une ligne par taux en France continentale, avec la base hors TVA et la TVA correspondante ; le taux normal est de 20 %</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">15</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Reversement de TVA antérieurement déduite (régularisations)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">16</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Total de la TVA brute</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">17</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">TVA brute sur les acquisitions intracommunautaires de la ligne B2</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">19, 20</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">TVA déductible par catégorie : immobilisations, puis autres biens et services (Pennylane indique la ligne 19 pour les immobilisations et la ligne 20 pour les autres biens et services, fiche du 13/01/2026)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">21</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Compléments de déduction (omissions, régularisations, impayés, avoirs)</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">22</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Crédit antérieur reporté ; un crédit dont le remboursement a été demandé ne peut plus être imputé</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">23</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Total de la TVA déductible</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">TD</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">TVA due : ligne 16 moins ligne 23, si le résultat est positif ou nul</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">28</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">TVA nette due : TD moins les crédits d'accise imputés, sans valeur négative</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">25, 26, 27</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Crédit de TVA (25), partie demandée en remboursement (26), reste reporté sur la ligne 22 de la déclaration suivante (27 = 25 moins 26)</td></tr>
<tr><td style="padding:8px;">32</td><td style="padding:8px;">Total à payer, taxes assimilées comprises</td></tr>
</tbody></table>
<p>Pour la ligne 26, la notice fixe un minimum de 760 € pour une déclaration de janvier à novembre ou des trimestres 1 à 3, et de 150 € pour décembre ou le 4e trimestre. Source du tableau : notice 3310-NOT-CA3-SD, impots.gouv.fr, lue le 24/12/2026 (l'édition ne porte pas d'année imprimée).</p>

<h2>Exemple 1 : TVA à payer</h2>
<p>Exemple fictif, un trimestre : 10 000 € HT de prestations de services à 20 %, et 3 000 € HT d'achats de services avec 600 € de TVA déductible.</p>
<ul>
<li>A1 : 10 000 € (chiffre d'affaires hors TVA).</li>
<li>Ligne du taux normal (08, 09 ou 9B selon le taux, d'après la notice) : base 10 000 €, TVA 2 000 €. Ligne 16 : 2 000 €.</li>
<li>Ligne 20 (autres biens et services) : 600 €. Ligne 23 : 600 €.</li>
<li>TD : 2 000 moins 600 = 1 400 €. Ligne 28 : 1 400 € à payer au dépôt.</li>
</ul>

<h2>Exemple 2 : crédit de TVA</h2>
<p>Exemple fictif, un trimestre : 2 000 € HT de ventes avec 400 € de TVA, et 5 000 € HT d'achats avec 1 000 € de TVA déductible.</p>
<ul>
<li>Ligne 16 : 400 €. Ligne 23 : 1 000 €. TD : aucune TVA due.</li>
<li>Ligne 25 (crédit) : 1 000 moins 400 = 600 €.</li>
<li>Ce crédit est inférieur au minimum de 760 € de la ligne 26 pour un trimestre 1 à 3 : il n'est pas remboursable ce trimestre et la ligne 27 le reporte sur la ligne 22 de la déclaration suivante.</li>
</ul>

<h2>Logiciels qui préparent la CA3</h2>
<p>Nous avons vérifié, sur les pages des éditeurs lues les 23 et 24/12/2026, ce que chaque logiciel affilié du site fait de la CA3. Les prix sont ceux affichés à cette date, hors taxe quand la page le précise (Finom n'indique pas HT).</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;">
<thead><tr><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Logiciel</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Ce que dit l'éditeur</th><th style="text-align:left;padding:8px;border-bottom:2px solid #e5e7eb;">Offre et prix affichés</th></tr></thead>
<tbody>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Pennylane</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Préremplit la CA3 depuis les écritures et la transmet à l'administration (fiche du 13/01/2026) ; télédéclaration réservée à l'abonnement « Premium avec comptabilité internalisée » et au rôle « Comptable interne » ; la déclaration part vers le service des impôts par un partenaire EDI agréé, jedeclare.com pour la CA3 (aide Pennylane)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Premium : 79 € par mois HT, « + Module comptable » ; seule offre où la page des tarifs mentionne les déclarations de TVA en EDI</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Indy</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Indy construit la déclaration à partir des transactions catégorisées, que l'utilisateur vérifie à chaque étape ; la télétransmission est possible mais facultative (aide Indy, 09/11/2026)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Déclarations de TVA à partir de l'offre Autonomie ; la page des tarifs (modifiée le 23/12/2026) affiche plusieurs montants selon les blocs (15, 24 ou 49 € par mois), à vérifier sur la page</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Tiime</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Déclaration de TVA depuis l'application web, télétransmission annulable pendant 2 heures ; réservée à un utilisateur rattaché à un cabinet comptable partenaire ayant activé l'option (aide Tiime, 16/09/2026)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Offres Smart (17,99 € par mois HT, 215,88 € HT facturés par an) et Business (24,99 € par mois HT, 299,88 € HT par an), hors offre Free ; la page affiche aussi des tarifs plus élevés selon la taille</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Axonaut</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Calcule la TVA collectée et déductible ; la déclaration se dépose sur impots.gouv.fr (article mis à jour le 15/12/2026)</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;">Essai gratuit de 15 jours ; tarif non indiqué sur la page lue</td></tr>
<tr><td style="padding:8px;">Finom</td><td style="padding:8px;">Prépare les déclarations de TVA ; le pied de page précise que Finom ne transmet pas les déclarations aux autorités fiscales françaises, contrairement à une phrase de la FAQ qui parle de « déposer »</td><td style="padding:8px;">Tableau des offres citant « Déclaration automatique de la TVA (CA3 et CA12) » sans identifier l'offre ; Solo 9 € par mois et Basic 15 € par mois après 6 mois gratuits</td></tr>
</tbody></table>
<p>Les pages de Shine et de Freebe lues à cette date décrivent la déclaration sur impots.gouv.fr sans fonction de préparation de la CA3 dans le logiciel ; elles ne figurent donc pas dans le tableau. Les offres et les conditions changent : vérifiez-les sur le site de l'éditeur avant de vous abonner. Voir les avis détaillés : <a href="/blog/pennylane-avis-test-complet">Pennylane</a>, <a href="/blog/indy-avis-test-complet">Indy</a>, <a href="/blog/tiime-avis-test-complet">Tiime</a>, <a href="/blog/axonaut-avis-test-complet">Axonaut</a>, <a href="/blog/finom-avis-test-complet">Finom</a>, et le <a href="/comparatif">comparatif des logiciels de facturation</a>.</p>
<p>Liens partenaires (facturationpro.com reçoit une commission si vous vous abonnez, sans coût supplémentaire pour vous) : <a href="https://lb.affilae.com/r/?p=608019f0b27a1f2e0480a96d&af=792&lp=https%3A%2F%2Fwww.pennylane.com%2Ffr%3Futm_source%3Dafl%26utm_campaign%3Dpennylane-fr%26utm_medium%3Dguillaume-berthier" rel="nofollow sponsored noopener" target="_blank">Pennylane</a>, <a href="https://www.indy.fr/?ae=2183" rel="nofollow sponsored noopener" target="_blank">Indy</a>, <a href="https://c3po.link/QsBurabSNE" rel="nofollow sponsored noopener" target="_blank">Tiime</a>, <a href="https://axonaut.com/?a=B7B10H14AC" rel="nofollow sponsored noopener" target="_blank">Axonaut</a>, <a href="https://o10o.xyz/dpl/6af5b939b3f45?url=https%3A%2F%2Ffinom.co%2Ffr-fr%2F" rel="nofollow sponsored noopener" target="_blank">Finom</a>.</p>
<p>Pour la mise en place, voir aussi <a href="/guide/facturation-freelance-france-guide-complet">le guide de la facturation freelance</a>, <a href="/outils/modele-facture">le modèle de facture gratuit</a> et <a href="/">la page d'accueil</a> du site.</p>

<h2>FAQ : déclaration CA3</h2>
<p><strong>Où déposer la CA3 ?</strong><br/>En ligne, dans la rubrique de déclaration de TVA de l'espace professionnel d'impots.gouv.fr, ou par un logiciel qui transmet par EDI. La notice impose la télédéclaration (impots.gouv.fr, notice 3310-NOT-CA3-SD).</p>
<p><strong>Quelle est la date limite de la CA3 ?</strong><br/>Entre le 15 et le 24 du mois suivant la période d'après service-public.fr (fiche vérifiée le 06/11/2026). La date exacte est indiquée dans l'espace professionnel ; pour avril 2027, le calendrier fiscal indique le 15 au 26 avril.</p>
<p><strong>Que faire en cas de crédit de TVA ?</strong><br/>Le crédit apparaît à la ligne 25. Il est reporté à la ligne 22 de la déclaration suivante, ou remboursé s'il atteint 760 € (150 € pour décembre ou le 4e trimestre) et que vous le demandez à la ligne 26 (notice 3310-NOT-CA3-SD).</p>
<p><strong>Faut-il déposer une CA3 sans opération ?</strong><br/>Oui : une période sans opération se déclare « Néant » (notice 3310-NOT-CA3-SD).</p>
<p><strong>Peut-on regrouper plusieurs mois dans une seule CA3 ?</strong><br/>Non. La notice interdit de cumuler plusieurs mois ou trimestres sur une même déclaration.</p>
<p><strong>Quelle différence entre la CA3 et la CA12 ?</strong><br/>La CA12 est la déclaration annuelle du régime simplifié, supprimé le 1er janvier 2027 ; la CA3 est la déclaration mensuelle ou trimestrielle du régime réel normal (impots.gouv.fr, 22/09/2026). La dernière CA12 est due le 4 mai 2027 pour un exercice clos le 31 décembre 2026 : voir <a href="/blog/fin-ca12-regime-simplifie-tva-2027">la fin de la CA12</a>.</p>

<p><em>Sources : <a href="https://www.impots.gouv.fr/sites/default/files/formulaires/3310-ca3-sd/2026/3310-ca3-sd_5426.pdf" rel="noopener" target="_blank">impots.gouv.fr, notice 3310-NOT-CA3-SD</a> (lue le 24/12/2026) ; <a href="https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027" rel="noopener" target="_blank">impots.gouv.fr, suppression du régime simplifié</a> (22/09/2026) ; <a href="https://www.impots.gouv.fr/calendrier-fiscal/2027-04" rel="noopener" target="_blank">impots.gouv.fr, calendrier fiscal d'avril 2027</a> ; <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23566" rel="noopener" target="_blank">service-public.fr, déclarer et payer la TVA</a> (vérifiée le 06/11/2026) ; <a href="https://www.pennylane.com/fr/fiches-pratiques/comptabilite/ca3" rel="noopener" target="_blank">Pennylane, fiche CA3</a> (13/01/2026) ; <a href="https://help.pennylane.com/fr/articles/18708-teledeclarer-la-tva" rel="noopener" target="_blank">Pennylane, télédéclarer la TVA</a> ; <a href="https://www.pennylane.com/fr/tarifs" rel="noopener" target="_blank">Pennylane, tarifs</a> ; <a href="https://wikicompta.indy.fr/fr/articles/5430390-comment-faire-ma-declaration-de-tva-au-regime-normal" rel="noopener" target="_blank">Indy, déclaration de TVA au régime normal</a> (09/11/2026) ; <a href="https://www.indy.fr/prix/" rel="noopener" target="_blank">Indy, prix</a> (modifiée le 23/12/2026) ; <a href="https://support.tiime.fr/fr/articles/502859-declarer-votre-tva-depuis-tiime" rel="noopener" target="_blank">Tiime, déclarer votre TVA</a> (16/09/2026) ; <a href="https://www.tiime.fr/tarifs" rel="noopener" target="_blank">Tiime, tarifs</a> ; <a href="https://axonaut.com/blog/declaration-tva/" rel="noopener" target="_blank">Axonaut, déclaration de TVA</a> (mis à jour le 15/12/2026) ; <a href="https://finom.co/fr-fr/business-account-accounting/" rel="noopener" target="_blank">Finom, comptabilité</a>. Pages lues les 23 et 24/12/2026. Les montants de l'exemple sont fictifs. Règles et prix susceptibles d'évoluer : vérifiez auprès de votre service des impôts et de l'éditeur.</em></p>
`.trim(),
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return BLOG_POSTS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
