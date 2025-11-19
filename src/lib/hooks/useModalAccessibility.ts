import { RefObject, useEffect } from 'react'

// Hook to manage modal accessibility features
export const useModalAccessibility = (
  isOpen: boolean,
  close: () => void,
  triggerRef: RefObject<HTMLButtonElement>,
  closeRef: RefObject<HTMLButtonElement>,
) => {
  // Focus management
  useEffect(() => {
    if (isOpen) closeRef.current?.focus()
    else triggerRef.current?.focus()
  }, [isOpen, closeRef, triggerRef])

  // Escape handler + scroll lock
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('types-modal-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('types-modal-open')
    }
  }, [isOpen, close])
}
