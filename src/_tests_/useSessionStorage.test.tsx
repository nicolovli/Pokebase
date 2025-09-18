// src/lib/useSessionStorage.min.test.tsx
// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { useSessionStorage } from '../lib/useSessionStorage'

function Demo() {
  const [val, setVal, reset] = useSessionStorage<string>('test:key', 'hello')
  return (
    <div>
      <pre data-testid="val">{val}</pre>
      <button type="button" onClick={() => setVal('world')}>
        set
      </button>
      <button type="button" onClick={reset}>
        reset
      </button>
    </div>
  )
}

describe('useSessionStorage (minimal)', () => {
  beforeEach(() => sessionStorage.clear())

  it('reads initial, writes, and resets', async () => {
    render(<Demo />)
    expect(screen.getByTestId('val')).toHaveTextContent('hello')

    await userEvent.click(screen.getByText('set'))
    expect(screen.getByTestId('val')).toHaveTextContent('world')
    expect(sessionStorage.getItem('test:key')).toBe(JSON.stringify('world'))

    await userEvent.click(screen.getByText('reset'))
    expect(screen.getByTestId('val')).toHaveTextContent('hello')
    expect(sessionStorage.getItem('test:key')).toBeNull()
  })
})
