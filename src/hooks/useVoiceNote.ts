import { useCallback, useRef, useState } from 'react'
import { useUIStore } from '@/store/uiStore'

type VoiceState = 'idle' | 'listening' | 'done' | 'error'

interface SpeechRecognitionEvent extends Event {
  resultIndex: number
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionLike {
  continuous: boolean
  interimResults: boolean
  lang: string
  onstart: (() => void) | null
  onresult: ((e: SpeechRecognitionEvent) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike

function getSpeechRecognition(): SpeechRecognitionConstructor | undefined {
  if (typeof window === 'undefined') return undefined
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any
  return w.SpeechRecognition || w.webkitSpeechRecognition
}

interface UseVoiceNote {
  isSupported: boolean
  state: VoiceState
  transcript: string
  interimTranscript: string
  start: () => void
  stop: () => void
  reset: () => void
}

export function useVoiceNote(): UseVoiceNote {
  const voiceLang = useUIStore((s) => s.voiceLang)
  const SR = getSpeechRecognition()
  const isSupported = !!SR
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const [state, setState] = useState<VoiceState>('idle')
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')

  const start = useCallback(() => {
    if (!SR) return
    const recognition = new SR()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = voiceLang

    recognition.onstart = () => setState('listening')
    recognition.onresult = (e: SpeechRecognitionEvent) => {
      let interim = ''
      let final = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const text = e.results[i][0].transcript
        if (e.results[i].isFinal) final += text
        else interim += text
      }
      if (final) setTranscript((prev) => (prev + ' ' + final).trim())
      setInterimTranscript(interim)
    }
    recognition.onerror = () => setState('error')
    recognition.onend = () => { setState('done'); setInterimTranscript('') }

    recognitionRef.current = recognition
    recognition.start()
  }, [SR, voiceLang])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
  }, [])

  const reset = useCallback(() => {
    setTranscript('')
    setInterimTranscript('')
    setState('idle')
  }, [])

  return { isSupported, state, transcript, interimTranscript, start, stop, reset }
}
