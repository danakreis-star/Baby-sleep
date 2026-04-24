import { Mic, MicOff, Square } from 'lucide-react'
import { useVoiceNote } from '@/hooks/useVoiceNote'
import { cn } from '@/utils/cn'

interface Props {
  onTranscript: (text: string) => void
}

export function VoiceNoteRecorder({ onTranscript }: Props) {
  const { isSupported, state, transcript, interimTranscript, start, stop } = useVoiceNote()

  const handleStop = () => {
    stop()
    if (transcript) onTranscript(transcript)
  }

  if (!isSupported) {
    return (
      <div className="flex items-center gap-2 text-white/40 text-sm">
        <MicOff size={16} />
        <span>Voice notes not supported in this browser</span>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <button
          onClick={state === 'listening' ? handleStop : start}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
            state === 'listening'
              ? 'bg-red-600 text-white animate-pulse'
              : 'bg-white/10 text-white hover:bg-white/20'
          )}
        >
          {state === 'listening' ? <Square size={14} /> : <Mic size={14} />}
          {state === 'listening' ? 'Stop' : 'Voice note'}
        </button>
        {state === 'done' && transcript && (
          <span className="text-xs text-green-400">Saved</span>
        )}
      </div>
      {(transcript || interimTranscript) && (
        <p className="text-sm text-white/70 italic bg-white/5 rounded-xl px-3 py-2">
          {transcript}
          {interimTranscript && <span className="text-white/40"> {interimTranscript}</span>}
        </p>
      )}
    </div>
  )
}
