import { ref } from 'vue'
import { DOCUMENTS } from './dummyData'
import { currentUser } from './auth'

function cloneDocs(list) {
  return list.map((d) => ({
    ...d,
    summary: d.summary.map((s) => ({ ...s })),
    issues: d.issues.map((i) => ({ ...i })),
  }))
}

export const historyDocs = ref(cloneDocs(DOCUMENTS))

export function findDocById(id) {
  return historyDocs.value.find((d) => d.id === id) || null
}

export function deleteHistoryDoc(id) {
  historyDocs.value = historyDocs.value.filter((d) => d.id !== id)
}

export function restoreHistoryDocs() {
  historyDocs.value = cloneDocs(DOCUMENTS)
}

export function addHistoryDoc(doc) {
  const existingIdx = historyDocs.value.findIndex(
    (d) => d.title.toLowerCase() === doc.title.toLowerCase() && d.originalText === doc.originalText
  )
  if (existingIdx !== -1) {
    historyDocs.value.splice(existingIdx, 1)
  }
  historyDocs.value.unshift(doc)
}

const INFORMAL_RULES = [
  { pattern: /\bgak\b/gi, suggestion: 'tidak', msg: 'Kata "gak" termasuk ragam tidak baku untuk tulisan formal.' },
  { pattern: /\bnggak\b/gi, suggestion: 'tidak', msg: 'Kata "nggak" kurang baku; gunakan "tidak".' },
  { pattern: /\bga\b/gi, suggestion: 'tidak', msg: 'Singkatan "ga" sebaiknya ditulis "tidak".' },
  { pattern: /\bbanget\b/gi, suggestion: 'sangat', msg: 'Kata "banget" termasuk ragam lisan; ganti dengan "sangat".' },
  { pattern: /\bcuma\b/gi, suggestion: 'hanya', msg: 'Kata "cuma" kurang formal; gunakan "hanya".' },
  { pattern: /\btapi\b/gi, suggestion: 'tetapi', msg: 'Kata hubung "tetapi" lebih tepat untuk tulisan formal.' },
  { pattern: /\budah\b/gi, suggestion: 'sudah', msg: 'Gunakan bentuk baku "sudah".' },
  { pattern: /\bbikin\b/gi, suggestion: 'membuat', msg: 'Kata "bikin" termasuk ragam kasual; gunakan "membuat".' },
  { pattern: /\bgimana\b/gi, suggestion: 'bagaimana', msg: 'Gunakan bentuk baku "bagaimana".' },
  { pattern: /\bkayak\b/gi, suggestion: 'seperti', msg: 'Kata "kayak" sebaiknya diganti dengan "seperti".' },
  { pattern: /\bkalo\b/gi, suggestion: 'apabila', msg: 'Kata "kalo" tidak baku; gunakan "apabila" atau "jika".' },
  { pattern: /\bsoalnya\b/gi, suggestion: 'karena', msg: 'Kata "soalnya" terlalu kasual; gunakan "karena".' },
  { pattern: /\bemang\b/gi, suggestion: 'memang', msg: 'Gunakan bentuk baku "memang".' },
  { pattern: /\bbiar\b/gi, suggestion: 'agar', msg: 'Kata "biar" sebaiknya diganti dengan "agar".' },
  { pattern: /\bpake\b/gi, suggestion: 'menggunakan', msg: 'Kata "pake" tidak baku; gunakan "menggunakan".' },
  { pattern: /\bmemakai\b/gi, suggestion: 'menggunakan', msg: 'Kata "menggunakan" lebih sesuai untuk nada tulisan formal.' },
  { pattern: /\baja\b/gi, suggestion: 'saja', msg: 'Gunakan bentuk baku "saja".' },
  { pattern: /\bdoang\b/gi, suggestion: 'saja', msg: 'Kata "doang" termasuk ragam tidak baku.' },
  { pattern: /\bbisa saja\b/gi, suggestion: 'berisiko', msg: 'Pemilihan diksi yang lebih tegas memperjelas makna kalimat.' },
  { pattern: /\byg\b/gi, suggestion: 'yang', msg: 'Hindari singkatan "yg" dalam naskah formal.' },
  { pattern: /\bdgn\b/gi, suggestion: 'dengan', msg: 'Hindari singkatan "dgn" dalam naskah formal.' },
  { pattern: /\butk\b/gi, suggestion: 'untuk', msg: 'Hindari singkatan "utk" dalam naskah formal.' },
  { pattern: /\btdk\b/gi, suggestion: 'tidak', msg: 'Hindari singkatan "tdk" dalam naskah formal.' },
]

const AI_PHRASE_RULES = [
  { pattern: /\bSelain itu,/g, suggestion: 'Di samping itu,', msg: 'Transisi "Selain itu," sering muncul berulang pada pola teks generatif.' },
  { pattern: /\bPada akhirnya,/g, suggestion: 'Akibatnya,', msg: 'Gunakan konjungsi sebab-akibat yang lebih spesifik.' },
  { pattern: /\bDi era digital\b/gi, suggestion: 'Dalam perkembangan teknologi saat ini', msg: 'Frasa pembuka "Di era digital" terasa terlalu generik.' },
  { pattern: /\bDi era sekarang\b/gi, suggestion: 'Saat ini', msg: 'Frasa "Di era sekarang" dapat diringkas agar lebih lugas.' },
  { pattern: /\bSecara keseluruhan,/g, suggestion: 'Ringkasnya,', msg: 'Penanda simpulan generik; variasikan agar lebih alami.' },
  { pattern: /\bOleh karena itu,/g, suggestion: 'Dengan demikian,', msg: 'Konjungsi "Oleh karena itu," umum dipakai berulang pada teks AI.' },
  { pattern: /\bPenting untuk dicatat\b/gi, suggestion: 'Perlu diperhatikan', msg: 'Frasa "Penting untuk dicatat" menyerupai pola terjemahan AI.' },
  { pattern: /\bTidak dapat dipungkiri\b/gi, suggestion: 'Kenyataannya', msg: 'Ungkapan klise; gunakan kalimat yang lebih langsung.' },
]

const STOP_WORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'untuk', 'dengan', 'pada', 'dalam', 'ini', 'itu',
  'atau', 'adalah', 'akan', 'juga', 'dapat', 'tidak', 'oleh', 'sebagai', 'karena',
  'bahwa', 'lebih', 'sudah', 'telah', 'masih', 'bisa', 'harus', 'agar', 'saat',
  'kita', 'kami', 'mereka', 'anda', 'saya', 'sebuah', 'para', 'hanya', 'tetapi',
])

function formatDateID(date = new Date()) {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ]
  const day = String(date.getDate()).padStart(2, '0')
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`
}

function buildSummary(issues) {
  const counts = {}
  for (const issue of issues) {
    counts[issue.type] = (counts[issue.type] || 0) + 1
  }
  return Object.entries(counts).map(([type, count]) => ({ type, count }))
}

export function computeMetricsFromIssues(text, issues) {
  const wordsArr = text.trim() ? text.trim().split(/\s+/) : []
  const words = wordsArr.length
  const sentencesList = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const sentences = Math.max(sentencesList.length, words > 0 ? 1 : 0)

  const summary = buildSummary(issues)
  const penalty = issues.length * 6
  const score = Math.max(42, Math.min(98, 96 - penalty))

  const simCount = issues.filter((i) => i.type === 'similarity' || i.type === 'repetition').length
  const aiCount = issues.filter((i) => i.type === 'ai').length

  const similarityPct = Math.min(65, Math.max(4, 6 + simCount * 9))
  const aiPct = Math.min(78, Math.max(8, 12 + aiCount * 14 + Math.min(issues.length, 4) * 2))
  const aiLevel = aiPct >= 50 ? 'TINGGI' : aiPct >= 30 ? 'SEDANG' : 'RENDAH'

  return { words, sentences, score, similarityPct, aiPct, aiLevel, summary }
}

export function analyzeTextDummy(rawTitle, rawText) {
  const cleanTitle = (rawTitle || '').trim() || 'Naskah Tanpa Judul'
  const text = (rawText || '').trim()
  const author = currentUser.value?.name || 'Pengguna Runut'
  const date = formatDateID()

  const preset = DOCUMENTS.find((d) => d.originalText.trim() === text)
  if (preset) {
    const clonedIssues = preset.issues.map((i, idx) => ({ ...i, id: `iss-${Date.now()}-${idx}` }))
    return {
      ...preset,
      id: `naskah-${Date.now()}`,
      title: cleanTitle,
      author,
      date,
      summary: preset.summary.map((s) => ({ ...s })),
      issues: clonedIssues,
    }
  }

  const issues = []
  const usedTexts = new Set()
  let seq = 1

  const pushIssue = (type, matchText, suggestion, message) => {
    const key = matchText.toLowerCase()
    if (!matchText || usedTexts.has(key)) return
    usedTexts.add(key)
    issues.push({
      id: `iss-${Date.now()}-${seq++}`,
      type,
      text: matchText,
      suggestion,
      message,
    })
  }

  // 1. Tingkat Formalitas
  for (const rule of INFORMAL_RULES) {
    const m = text.match(rule.pattern)
    if (m && m[0]) {
      pushIssue('formality', m[0], rule.suggestion, rule.msg)
    }
    if (issues.length >= 4) break
  }

  // 2. Indikasi AI
  for (const rule of AI_PHRASE_RULES) {
    const m = text.match(rule.pattern)
    if (m && m[0]) {
      pushIssue('ai', m[0], rule.suggestion, rule.msg)
    }
  }

  // 3. Konsistensi Gaya (campuran kata ganti saya/aku atau Anda/kamu)
  const hasSaya = /\bsaya\b/i.test(text)
  const akuMatch = text.match(/\baku\b/i)
  if (hasSaya && akuMatch) {
    pushIssue(
      'consistency',
      akuMatch[0],
      'saya',
      'Pergantian kata ganti dari "saya" ke "aku" membuat gaya bahasa tidak konsisten.'
    )
  }
  const hasAnda = /\banda\b/i.test(text)
  const kamuMatch = text.match(/\bkamu\b/i)
  if (hasAnda && kamuMatch) {
    pushIssue(
      'consistency',
      kamuMatch[0],
      'Anda',
      'Pergantian sapaan dari "Anda" ke "kamu" tidak konsisten.'
    )
  }

  // 4. Pengulangan Kata (kata muncul >= 3 kali)
  const wordCounts = new Map()
  const rawWords = text.match(/[A-Za-zÀ-ÿ-]+/g) || []
  for (const w of rawWords) {
    const lower = w.toLowerCase()
    if (lower.length < 4 || STOP_WORDS.has(lower)) continue
    wordCounts.set(lower, (wordCounts.get(lower) || 0) + 1)
  }
  let repAdded = 0
  for (const [word, count] of wordCounts.entries()) {
    if (count >= 3 && repAdded < 2) {
      const exactMatch = text.match(new RegExp(`\\b${word}\\b`, 'i'))
      if (exactMatch) {
        pushIssue(
          'repetition',
          exactMatch[0],
          `${exactMatch[0]} (variasikan diksi)`,
          `Kata "${exactMatch[0]}" muncul ${count} kali. Pertimbangkan memakai sinonim agar tidak monoton.`
        )
        repAdded++
      }
    }
  }

  // 5. Pola Kalimat (kalimat terlalu panjang > 24 kata)
  const sentencesList = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
  for (const sent of sentencesList) {
    const sWords = sent.split(/\s+/)
    if (sWords.length > 24) {
      const snippet = sWords.slice(0, 7).join(' ')
      pushIssue(
        'sentence',
        snippet,
        `${snippet}… (pecah menjadi dua kalimat)`,
        `Kalimat sepanjang ${sWords.length} kata terasa terlalu panjang. Pecah menjadi dua kalimat ringkas.`
      )
      break
    }
  }

  // 6. Kemiripan Teks (dua kalimat dengan irisan kata >= 40%)
  if (sentencesList.length >= 2) {
    const tokenSets = sentencesList.map(
      (s) =>
        new Set(
          (s.toLowerCase().match(/[a-zà-ÿ]{4,}/g) || []).filter((w) => !STOP_WORDS.has(w))
        )
    )
    outer: for (let i = 0; i < tokenSets.length; i++) {
      for (let j = i + 1; j < tokenSets.length; j++) {
        const a = tokenSets[i]
        const b = tokenSets[j]
        if (a.size < 3 || b.size < 3) continue
        let overlap = 0
        for (const w of a) if (b.has(w)) overlap++
        const ratio = overlap / Math.min(a.size, b.size)
        if (ratio >= 0.4) {
          const snippet = sentencesList[j].split(/\s+/).slice(0, 6).join(' ')
          pushIssue(
            'similarity',
            snippet,
            `${snippet}… (parafrase gagasan)`,
            'Kalimat ini memiliki kemiripan kosakata tinggi dengan kalimat sebelumnya.'
          )
          break outer
        }
      }
    }
  }

  const metrics = computeMetricsFromIssues(text, issues)

  let revisedText = text
  for (const issue of issues) {
    if (!issue.suggestion.includes('(')) {
      revisedText = revisedText.replace(issue.text, issue.suggestion)
    }
  }

  return {
    id: `naskah-${Date.now()}`,
    category: 'Naskah',
    title: cleanTitle,
    author,
    date,
    ...metrics,
    originalText: text,
    revisedText,
    issues,
  }
}
