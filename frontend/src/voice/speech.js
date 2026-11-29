export function createSpeechRecognition(language) {
  if (typeof window === 'undefined') return null

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition
  if (!SpeechRecognition) return null

  const recognition = new SpeechRecognition()
  recognition.lang = language
  recognition.interimResults = false
  recognition.maxAlternatives = 1
  return recognition
}
