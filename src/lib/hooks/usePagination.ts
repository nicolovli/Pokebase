import { useEffect, useRef, useState } from 'react'

// hook to manage pagination state and actions
export const usePagination = (
  currentPage: number,
  totalPages: number,
  onPageChange: (page: number) => void,
) => {
  const [draft, setDraft] = useState<number>(currentPage)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    // eslint-disable-next-line @eslint-react/hooks-extra/no-direct-set-state-in-use-effect
    setDraft(currentPage)
  }, [currentPage])

  // ensures the page number is withing the valid range of pages
  const clamp = (n: number) => {
    const v = Number.isFinite(n) ? n : currentPage
    return Math.max(1, Math.min(totalPages, Math.floor(v)))
  }

  const submitDraft = () => {
    const target = clamp(draft)
    if (target !== currentPage) onPageChange(target)
  }

  const cancelDraft = () => setDraft(currentPage)

  return {
    draft,
    setDraft,
    inputRef,
    submitDraft,
    cancelDraft,
    clamp,
  }
}
