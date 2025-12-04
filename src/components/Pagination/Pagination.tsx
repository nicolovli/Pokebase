import { usePagination } from '../../lib/hooks'
import { PaginationInput } from './PaginationInput'
import './pagination.css'

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

// Pagination component to navigate through pages of content
export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const { draft, setDraft, inputRef, submitDraft, cancelDraft } = usePagination(
    currentPage,
    totalPages,
    onPageChange,
  )
  if (totalPages <= 1) {
    return null
  }

  return (
    <section className="pagination" aria-label="pagination navigation">
      <button
        className="clickable"
        type="button"
        aria-label="previous button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <PaginationInput
        draft={draft}
        setDraft={setDraft}
        inputRef={inputRef}
        totalPages={totalPages}
        submitDraft={submitDraft}
        cancelDraft={cancelDraft}
      />

      <button
        className="clickable"
        type="button"
        aria-label="next button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </section>
  )
}
