import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { MemoryRouter } from 'react-router'
import { LangProvider } from '../i18n/lang'
import { Docs } from './Docs'

const mount = () =>
  render(
    <LangProvider>
      <MemoryRouter>
        <Docs />
      </MemoryRouter>
    </LangProvider>,
  )

const step = (name: RegExp) => screen.getByRole('button', { name })

test('4 steps, first open by default, others collapsed', () => {
  mount()
  const heads = screen.getAllByRole('button', { expanded: false }).concat(screen.getAllByRole('button', { expanded: true }))
  expect(heads).toHaveLength(4)
  expect(step(/Siapkan folder tugas/)).toHaveAttribute('aria-expanded', 'true')
  expect(step(/Beri perintah/)).toHaveAttribute('aria-expanded', 'false')
})

test('clicking step 2 opens it and closes step 1', async () => {
  mount()
  await userEvent.click(step(/Beri perintah/))
  expect(step(/Beri perintah/)).toHaveAttribute('aria-expanded', 'true')
  expect(step(/Siapkan folder tugas/)).toHaveAttribute('aria-expanded', 'false')
})

test('copy button writes example text and shows copied state', async () => {
  const user = userEvent.setup()
  const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  mount()
  await user.click(step(/Beri perintah/))
  // the open step's Salin is the last one (install block above has its own)
  const copies = screen.getAllByRole('button', { name: /salin/i })
  await user.click(copies[copies.length - 1])
  expect(write).toHaveBeenCalledWith(expect.stringContaining('style pixel RPG'))
  expect(await screen.findByText(/tersalin/i)).toBeInTheDocument()
})

test('stage timeline: clicking stage 3 shows its content', async () => {
  mount()
  await userEvent.click(step(/Tahap 0–5/))
  await userEvent.click(screen.getByRole('tab', { name: /Animasi/ }))
  expect(screen.getByText('Composition baru di Studio (localhost:3100)')).toBeInTheDocument()
  expect(screen.getByText('Tonton di Studio, beri catatan per detik')).toBeInTheDocument()
})

test('setup lists tools with versions, install commands and the 10 bundled skills', () => {
  mount()
  for (const n of ['Claude Code', 'Plugin superpowers', 'Node.js', 'Remotion', 'ffmpeg']) expect(screen.getByText(n)).toBeInTheDocument()
  expect(screen.getByText('≥ 20')).toBeInTheDocument()
  expect(screen.getByText(/cd "Beon Animation\/studio" && npm install/)).toBeInTheDocument()
  expect(screen.getAllByText(/^beon-/)).toHaveLength(10)
  expect(screen.getByText('beon-brand-mebiso')).toBeInTheDocument()
})
