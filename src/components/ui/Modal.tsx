import { type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'

interface ModalProps {
  id: string
  title: string
  children: ReactNode
}

export function Modal({ id, title, children }: ModalProps) {
  const { activeModal, closeModal } = useUIStore()
  if (activeModal !== id) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={closeModal}>
      <div
        className="w-full max-w-lg bg-night-800 border border-white/10 rounded-3xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button onClick={closeModal} className="p-2 rounded-xl hover:bg-white/10 text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
