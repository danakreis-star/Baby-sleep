import { useState } from 'react'
import { useBabyStore } from '@/store/babyStore'
import { useSleepStore } from '@/store/sleepStore'
import { useSleepTimer } from '@/hooks/useSleepTimer'
import { SleepTimerButton } from '@/components/sleep/SleepTimerButton'
import { SleepTypeToggle } from '@/components/sleep/SleepTypeToggle'
import { StopSleepSheet } from '@/components/sleep/StopSleepSheet'
import { ManualSleepForm } from '@/components/sleep/ManualSleepForm'
import { Modal } from '@/components/ui/Modal'
import { useUIStore } from '@/store/uiStore'
import { PenLine } from 'lucide-react'
import type { SleepType } from '@/types/sleep'

export function Logger() {
  const { activeBabyId } = useBabyStore()
  const { activeSleep } = useSleepTimer()
  const { discardActive } = useSleepStore()
  const { openModal } = useUIStore()
  const [sleepType, setSleepType] = useState<SleepType>('nap')
  const [showStopSheet, setShowStopSheet] = useState(false)

  if (!activeBabyId) return (
    <div className="text-center py-20 text-white/30">
      <p>No baby profile yet. Add one in Settings.</p>
    </div>
  )

  if (showStopSheet) {
    return (
      <div className="pt-4">
        <h2 className="text-lg font-semibold text-white mb-4">End Sleep</h2>
        <StopSleepSheet
          onDone={() => setShowStopSheet(false)}
          onDiscard={async () => { await discardActive(); setShowStopSheet(false) }}
        />
      </div>
    )
  }

  return (
    <div className="space-y-5 pt-2">
      {!activeSleep && (
        <SleepTypeToggle value={sleepType} onChange={setSleepType} />
      )}

      <SleepTimerButton
        babyId={activeBabyId}
        sleepType={sleepType}
        onStop={() => setShowStopSheet(true)}
      />

      {!activeSleep && (
        <button
          onClick={() => openModal('manual-sleep')}
          className="w-full flex items-center justify-center gap-2 py-3 text-sm text-white/50 hover:text-white transition-colors"
        >
          <PenLine size={16} />
          Log manually
        </button>
      )}

      <Modal id="manual-sleep" title="Log Sleep Manually">
        <ManualSleepForm babyId={activeBabyId} onSaved={() => useUIStore.getState().closeModal()} />
      </Modal>
    </div>
  )
}
