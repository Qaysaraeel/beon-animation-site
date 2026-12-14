import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { Dialog } from './Dialog'

test('Esc, backdrop and close button call onClose; focus moves inside', async () => {
  const onClose = vi.fn()
  render(
    <Dialog open onClose={onClose} labelledBy="t" closeLabel="Tutup">
      <h2 id="t">Judul</h2>
      <button>dalam</button>
    </Dialog>,
  )
  const dlg = screen.getByRole('dialog', { name: 'Judul' })
  expect(dlg).toHaveAttribute('aria-modal', 'true')
  expect(dlg.contains(document.activeElement)).toBe(true)
  await userEvent.keyboard('{Escape}')
  await userEvent.click(screen.getByTestId('dialog-backdrop'))
  await userEvent.click(screen.getByRole('button', { name: 'Tutup' }))
  expect(onClose).toHaveBeenCalledTimes(3)
})

test('Tab wraps inside the dialog', async () => {
  render(
    <Dialog open onClose={() => {}} labelledBy="t" closeLabel="Tutup">
      <h2 id="t">Judul</h2>
      <button>a</button>
      <button>b</button>
    </Dialog>,
  )
  const dlg = screen.getByRole('dialog')
  for (let i = 0; i < 5; i++) {
    await userEvent.tab()
    expect(dlg.contains(document.activeElement)).toBe(true)
  }
})

test('browser Back closes the dialog instead of leaving the page', async () => {
  const onClose = vi.fn()
  const { rerender } = render(
    <Dialog open onClose={onClose} labelledBy="t" closeLabel="Tutup">
      <h2 id="t">Judul</h2>
    </Dialog>,
  )
  const before = window.location.href
  window.history.back()
  await vi.waitFor(() => expect(onClose).toHaveBeenCalledTimes(1))
  expect(window.location.href).toBe(before)
  rerender(
    <Dialog open={false} onClose={onClose} labelledBy="t" closeLabel="Tutup">
      <h2 id="t">Judul</h2>
    </Dialog>,
  )
})
