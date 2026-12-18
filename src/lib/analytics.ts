type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export function analyticsConfigured() {
  return Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID)
}

export function loadAnalytics() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (!id || document.getElementById('ga-script')) return
  const script = document.createElement('script')
  script.id = 'ga-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
  const host = window as AnalyticsWindow
  host.dataLayer = host.dataLayer || []
  host.gtag = (...args: unknown[]) => {
    host.dataLayer?.push(args)
  }
  host.gtag('js', new Date())
  host.gtag('config', id, { anonymize_ip: true })
}

export function track(event: string, params?: Record<string, string>) {
  if (localStorage.getItem('kapongo-consent') !== 'granted') return
  const host = window as AnalyticsWindow
  host.gtag?.('event', event, params)
}
