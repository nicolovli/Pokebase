import { RefObject } from 'react'

type PaginationInputProps = {
  draft: number
  setDraft: (value: number) => void
  inputRef: RefObject<HTMLInputElement>
  totalPages: number
  submitDraft: () => void
  cancelDraft: () => void
}

// PaginationInput component for entering page numbers in the Pagination component
export const PaginationInput = ({
  draft,
  setDraft,
  inputRef,
  totalPages,
  submitDraft,
  cancelDraft,
}: PaginationInputProps) => {
  return (
    <form
      name="pagination"
      className="pagination-form"
      onSubmit={(e) => {
        e.preventDefault()
        submitDraft()
      }}
    >
      <span>Page</span>
      <input
        name="page-number"
        ref={inputRef}
        type="text"
        inputMode="numeric"
        min={1}
        max={totalPages}
        value={Number.isNaN(draft) ? '' : draft}
        onChange={(e) =>
          setDraft(e.target.value === '' ? ('' as unknown as number) : Number(e.target.value))
        }
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            cancelDraft()
            inputRef.current?.select()
          }
        }}
        onBlur={cancelDraft}
        className="page-input"
        aria-label="Go to page number"
      />
      <span>of {totalPages}</span>
    </form>
  )
}
