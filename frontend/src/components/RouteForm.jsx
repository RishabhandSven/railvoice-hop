import { useState } from 'react'
import { createSpeechRecognition } from '../voice/speech.js'

const copy = {
  'en-IN': {
    origin: 'From station',
    destination: 'To station',
    originPlaceholder: 'e.g. New Delhi',
    destinationPlaceholder: 'e.g. Mumbai Central',
    language: 'Language',
    plan: 'Find routes',
    listen: 'Speak destination',
    listening: 'Listening…',
    unsupported: 'Voice input is not supported in this browser.',
  },
  'hi-IN': {
    origin: 'कहाँ से',
    destination: 'कहाँ तक',
    originPlaceholder: 'जैसे नई दिल्ली',
    destinationPlaceholder: 'जैसे मुंबई सेंट्रल',
    language: 'भाषा',
    plan: 'रूट खोजें',
    listen: 'मंज़िल बोलें',
    listening: 'सुन रहे हैं…',
    unsupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।',
  },
}

export default function RouteForm({
  origin,
  destination,
  language,
  onOriginChange,
  onDestinationChange,
  onLanguageChange,
  onSubmit,
  loading,
}) {
  const [voiceMessage, setVoiceMessage] = useState('')
  const labels = copy[language]

  function listenForDestination() {
    const recognition = createSpeechRecognition(language)
    if (!recognition) {
      setVoiceMessage(labels.unsupported)
      return
    }

    setVoiceMessage(labels.listening)
    recognition.onresult = (event) => {
      onDestinationChange(event.results[0][0].transcript)
      setVoiceMessage('')
    }
    recognition.onerror = () => setVoiceMessage(labels.unsupported)
    recognition.start()
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        {labels.origin}
        <input
          required
          value={origin}
          onChange={(event) => onOriginChange(event.target.value)}
          placeholder={labels.originPlaceholder}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-slate-700">
        {labels.destination}
        <input
          required
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          placeholder={labels.destinationPlaceholder}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          className="rounded-lg border border-emerald-800 px-3 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50"
          type="button"
          onClick={listenForDestination}
        >
          {labels.listen}
        </button>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          {labels.language}
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2"
          >
            <option value="en-IN">English</option>
            <option value="hi-IN">हिन्दी</option>
          </select>
        </label>
      </div>
      {voiceMessage && (
        <p role="status" className="text-sm text-slate-600">
          {voiceMessage}
        </p>
      )}
      <button
        className="rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
        type="submit"
        disabled={loading}
      >
        {loading ? '…' : labels.plan}
      </button>
    </form>
  )
}
