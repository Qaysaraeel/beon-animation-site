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

test('workflow: 4 steps and 6 stages with what Claude sends and what you reply', () => {
  mount()
  for (const n of ['1. Siapkan folder tugas', '2. Beri perintah ke Claude Code', '3. Tahap 0–5, tiap tahap ACC', '4. Render & upload'])
    expect(screen.getByText(n)).toBeInTheDocument()
  expect(screen.getByText('3 · Animasi')).toBeInTheDocument()
  expect(screen.getByText('Composition baru di Studio (localhost:3100)')).toBeInTheDocument()
  expect(screen.getByText('Tonton di Studio, beri catatan per detik')).toBeInTheDocument()
})

test('tools row has a labelled icon per tool, plus versions and the 10 bundled skills', () => {
  mount()
  for (const n of ['Claude Code', 'Plugin superpowers', 'Node.js', 'Remotion', 'ffmpeg', 'Google Drive tim'])
    expect(screen.getByRole('img', { name: n })).toBeInTheDocument()
  expect(screen.getByText(/Node ≥ 20 · ffmpeg ≥ 6 · Remotion 4.0/)).toBeInTheDocument()
  expect(screen.getAllByText(/^beon-/)).toHaveLength(10)
})

test('install and example commands can be copied', async () => {
  const user = userEvent.setup()
  const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  mount()
  const copies = screen.getAllByRole('button', { name: /salin/i })
  expect(copies).toHaveLength(3)
  await user.click(copies[2])
  expect(write).toHaveBeenCalledWith(expect.stringContaining('style pixel RPG'))
  expect(await screen.findByText(/tersalin/i)).toBeInTheDocument()
})
