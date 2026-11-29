import { useState } from 'react'
import RouteForm from './components/RouteForm.jsx'
import { initialRouteState } from './state/routeState.js'

const copy = {
  'en-IN': {
    eyebrow: 'Railvoice · रेलवॉइस',
    title: 'Your next journey, spoken simply.',
    introduction:
      'Plan railway routes in English or Hindi. Start with a station pair or speak your destination.',
    summary: 'Journey summary',
    waiting:
      'Your direct trains and convenient mid-station connections will appear here.',
    options: 'route options',
  },
  'hi-IN': {
    eyebrow: 'Railvoice · रेलवॉइस',
    title: 'अगली रेल यात्रा, अब आसान आवाज़ में।',
    introduction:
      'अंग्रेज़ी या हिन्दी में रेल यात्रा की योजना बनाएँ। स्टेशन चुनें या अपनी मंज़िल बोलें।',
    summary: 'यात्रा का सारांश',
    waiting: 'सीधी ट्रेनें और बीच के स्टेशन से कनेक्शन यहाँ दिखेंगे।',
    options: 'यात्रा विकल्प',
  },
}

export default function App() {
  const [route, setRoute] = useState(initialRouteState)
  const { origin, destination, language, plan, loading, error } = route
  const labels = copy[language]

  async function submitPlan() {
    setRoute((current) => ({ ...current, loading: true, error: '', plan: null }))
    try {
      const baseUrl = (
        import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
      ).replace(/\/$/, '')
      const response = await fetch(`${baseUrl}/api/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination, language }),
      })
      if (!response.ok) throw new Error('Unable to fetch route options.')
      const result = await response.json()
      setRoute((current) => ({ ...current, plan: result }))
    } catch {
      setRoute((current) => ({
        ...current,
        error:
          language === 'hi-IN'
            ? 'रूट नहीं मिल सका। कृपया बैकएंड कनेक्शन जाँचें।'
            : 'Could not load routes. Check that the backend is running.',
      }))
    } finally {
      setRoute((current) => ({ ...current, loading: false }))
    }
  }

  return (
    <main className="min-h-screen px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
        <section className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
            {labels.eyebrow}
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {labels.title}
          </h1>
          <p className="mb-8 max-w-lg leading-7 text-slate-600">
            {labels.introduction}
          </p>
          <RouteForm
            origin={origin}
            destination={destination}
            language={language}
            onOriginChange={(value) =>
              setRoute((current) => ({ ...current, origin: value }))
            }
            onDestinationChange={(value) =>
              setRoute((current) => ({ ...current, destination: value }))
            }
            onLanguageChange={(value) =>
              setRoute((current) => ({ ...current, language: value }))
            }
            onSubmit={submitPlan}
            loading={loading}
          />
        </section>

        <section
          aria-live="polite"
          className="rounded-3xl bg-emerald-950 p-7 text-white shadow-sm sm:p-9"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-200">
            {labels.summary}
          </p>
          {error ? (
            <p className="leading-7 text-emerald-100">{error}</p>
          ) : plan ? (
            <>
              <h2 className="text-2xl font-semibold">
                {plan.summary_flashcard.headline}
              </h2>
              <p className="mt-3 leading-7 text-emerald-100">
                {plan.summary_flashcard.message}
              </p>
              <p className="mt-5 text-sm text-emerald-200">
                {plan.summary_flashcard.total_options} {labels.options}
              </p>
            </>
          ) : (
            <p className="leading-7 text-emerald-100">
              {labels.waiting}
            </p>
          )}
        </section>
      </div>
    </main>
  )
}
