const STORAGE_KEY = 'alie_metrics'

function readMetrics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return {
    visitors: 1,
    events: [],
    counts: {
      product_view: 0,
      pack_select: 0,
      add_to_bag: 0,
      addon_add: 0,
      upsell_accept: 0,
      reserve_click: 0,
    },
    survey: {
      source: null,
      timing: null,
    },
  }
}

function writeMetrics(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {}
}

/**
 * Lightweight localStorage funnel tracker for client demos.
 * Hook window.gtag / Meta Pixel inside this single function for production.
 */
export function trackDemoEvent(name, payload = {}) {
  const data = readMetrics()
  if (typeof data.counts[name] === 'number') {
    data.counts[name] += 1
  }
  data.events.push({ name, payload, at: new Date().toISOString() })
  if (data.events.length > 100) data.events = data.events.slice(-100)
  writeMetrics(data)

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, payload)
  }
}

export function saveSurveyAnswer(field, value) {
  const data = readMetrics()
  data.survey = { ...data.survey, [field]: value }
  writeMetrics(data)
}

export function getDemoSurvey() {
  return readMetrics().survey
}

/**
 * Reference formula for evaluating bundle/discount decisions by profit per visitor
 * rather than raw order count.
 */
export function getProfitPerVisitor({
  revenue,
  estimatedCost,
  discounts,
  visitors,
}) {
  if (!visitors || visitors <= 0) return 0
  return Math.round((revenue - estimatedCost - discounts) / visitors)
}
