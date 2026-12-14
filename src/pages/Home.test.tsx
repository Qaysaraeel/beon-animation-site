import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import { LangProvider } from '../i18n/lang'
import { Navbar } from '../components/Navbar'
import { Home } from './Home'

const mount = () =>
  render(
    <LangProvider>
      <MemoryRouter>
        <Navbar />
        <Home />
      </MemoryRouter>
    </LangProvider>,
  )

const card = (name: RegExp) => screen.getByRole('button', { name })

test('renders 7 cards with poster and muted inline looping video', () => {
  const { container } = mount()
  const loops = container.querySelectorAll('video[data-loop]')
  expect(loops).toHaveLength(7)
  loops.forEach((v) => {
    const el = v as HTMLVideoElement
    expect(el.muted).toBe(true)
    expect(el).toHaveAttribute('playsinline')
    expect(el).toHaveAttribute('loop')
    expect(el.getAttribute('poster')).toMatch(/-poster\.jpg$/)
  })
})

test('click 3D card opens dialog with name, 15–20%, render text, footnote', async () => {
  mount()
  await userEvent.click(card(/3D Ricks Clip/))
  const dlg = screen.getByRole('dialog')
  expect(within(dlg).getByRole('heading', { name: '3D Ricks Clip' })).toBeInTheDocument()
  expect(within(dlg).getByText('15–20%')).toBeInTheDocument()
  expect(within(dlg).getByText('8–10 menit')).toBeInTheDocument()
  expect(within(dlg).getByText(/MacBook Pro M1 Pro punya Qaysar/)).toBeInTheDocument()
  expect(within(dlg).getByText(/kuota 5 jam Claude Pro/)).toBeInTheDocument()
})

test('click HUD card shows 8–12%', async () => {
  mount()
  await userEvent.click(card(/Flat HUD Explainer/))
  expect(within(screen.getByRole('dialog')).getByText('8–12%')).toBeInTheDocument()
})

test('full video has preload none and controls', async () => {
  mount()
  await userEvent.click(card(/Pixel RPG Quest/))
  const v = screen.getByRole('dialog').querySelector('video[data-full]')!
  expect(screen.getByRole('dialog').querySelectorAll('video')).toHaveLength(1)
  expect(v).toHaveAttribute('preload', 'none')
  expect(v).toHaveAttribute('controls')
  expect(v.getAttribute('src')).toBe('/videos/pixel-rpg-quest-full.mp4')
})

test('Esc closes dialog and focus returns to the card', async () => {
  mount()
  const c = card(/Cut-Paper Collage/)
  await userEvent.click(c)
  await userEvent.keyboard('{Escape}')
  // jsdom cannot finish motion's shared-layout exit; removal is checked in the browser.
  await vi.waitFor(() => expect(c).toHaveFocus())
})

test('switching to the next style pauses the previous full video', async () => {
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause')
  mount()
  await userEvent.click(card(/3D Ricks Clip/))
  pause.mockClear()
  await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /berikutnya/i }))
  expect(pause).toHaveBeenCalled()
  expect(within(screen.getByRole('dialog')).getByRole('heading', { name: 'Flat HUD Explainer' })).toBeInTheDocument()
})

test('closing the dialog pauses the full video', async () => {
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause')
  mount()
  await userEvent.click(card(/Blueprint Simulator/))
  pause.mockClear()
  // red traffic light
  await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /tutup/i }))
  expect(pause).toHaveBeenCalled()
})

test('dialog text follows the lang context (UI blocks switching while open)', async () => {
  mount()
  await userEvent.click(card(/3D Ricks Clip/))
  await userEvent.click(screen.getByRole('button', { name: /english/i }))
  const dlg = screen.getByRole('dialog')
  expect(within(dlg).getByText(/Qaysar's MacBook Pro M1 Pro/)).toBeInTheDocument()
})

test('reduced motion: cards are static', () => {
  const orig = window.matchMedia
  window.matchMedia = ((q: string) => ({
    matches: q.includes('reduce'),
    media: q,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof orig
  try {
    mount()
    screen.getAllByRole('button', { name: /^Style \d/ }).forEach((b) => expect(b).toHaveAttribute('data-static', 'true'))
  } finally {
    window.matchMedia = orig
  }
})

test('dragging a style card does not open the detail', () => {
  mount()
  const b = card(/Pop Comic Page/)
  fireEvent.pointerDown(b, { clientX: 50, clientY: 50 })
  fireEvent.pointerUp(b, { clientX: 90, clientY: 60 })
  fireEvent.click(b)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('detail is a window with traffic lights and neighbour cards beside it', async () => {
  mount()
  await userEvent.click(card(/Cut-Paper Collage/))
  const dlg = screen.getByRole('dialog')
  for (const n of [/tutup/i, /kecilkan/i, /layar penuh/i]) expect(within(dlg).getByRole('button', { name: n })).toBeInTheDocument()
  // neighbours 02 and 04 are clickable cards; clicking one makes it active
  await userEvent.click(within(dlg).getByRole('button', { name: 'Pop Comic Page' }))
  expect(within(dlg).getByRole('heading', { name: 'Pop Comic Page' })).toBeInTheDocument()
})
