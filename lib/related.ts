import type { BlogPost } from './blog-posts'

const STOP = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'un', 'une', 'et', 'en', 'pour', 'a', 'au', 'aux', 'sur', 'par', 'ou', 'avec', 'sans', 'dans', 'ce', 'que', 'qui', 'comment', 'quel', 'quels', 'quelle', 'est', 'vs', 'guide', 'complet', 'comparatif', 'logiciel', 'logiciels', 'facture', 'facturation', '2026', '2027'])

function tokens(p: BlogPost): Set<string> {
  const raw = (p.title + ' ' + (p.keywords ?? []).join(' ') + ' ' + p.slug.replace(/-/g, ' ')).toLowerCase()
  const norm = raw.normalize('NFD').replace(/[̀-ͯ]/g, '')
  return new Set(norm.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)))
}

function score(a: BlogPost, ta: Set<string>, b: BlogPost, tb: Set<string>): number {
  let n = 0
  ta.forEach((w) => {
    if (tb.has(w)) n += 1
  })
  return n + (a.category === b.category ? 1.5 : 0)
}

// 3 articles liés par article, choisis par proximité de sujet, avec au plus 3 liens entrants
// par article quand c'est possible : chaque page reçoit des liens dans le texte d'autres pages.
export function buildRelated(posts: BlogPost[], perPost = 3): Record<string, string[]> {
  const toks = posts.map(tokens)
  const out: Record<string, string[]> = {}
  const inbound: Record<string, number> = {}
  posts.forEach((p) => {
    out[p.slug] = []
    inbound[p.slug] = 0
  })
  for (const cap of [perPost, perPost + 1, 999]) {
    for (let round = 0; round < perPost; round++) {
      posts.forEach((p, i) => {
        if (out[p.slug].length > round) return
        let best = -1
        let bestScore = -1
        posts.forEach((q, j) => {
          if (i === j || out[p.slug].includes(q.slug) || inbound[q.slug] >= cap) return
          const s = score(p, toks[i], q, toks[j]) - inbound[q.slug] * 0.01
          if (s > bestScore) {
            bestScore = s
            best = j
          }
        })
        if (best >= 0) {
          out[p.slug].push(posts[best].slug)
          inbound[posts[best].slug] += 1
        }
      })
    }
  }
  return out
}
