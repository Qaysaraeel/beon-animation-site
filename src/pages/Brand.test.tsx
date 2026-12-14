import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LangProvider } from '../i18n/lang'
import { Brand } from './Brand'

const mount = () =>
  render(
    <LangProvider>
      <MemoryRouter>
        <Brand />
      </MemoryRouter>
    </LangProvider>,
  )

test('renders rope and 3 hanging cards with logos', () => {
  const { container } = mount()
  expect(container.querySelector('[data-rope]')).toBeInTheDocument()
  for (const n of ['Jagoan Hosting', 'Mebiso', 'Ngalup.co']) {
    const b = screen.getByRole('button', { name: new RegExp(n) })
    expect(b.querySelector('img')).toHaveAttribute('src', expect.stringMatching(/^\/brand\/.+\.svg$/))
  }
})

test('click card opens detail with about, talent, rules, swatches', async () => {
  mount()
  await userEvent.click(screen.getByRole('button', { name: /Jagoan Hosting/ }))
  const dlg = screen.getByRole('dialog')
  expect(within(dlg).getByRole('heading', { name: 'Jagoan Hosting' })).toBeInTheDocument()
  expect(within(dlg).getByText(/Hosting, domain, cloud/)).toBeInTheDocument()
  expect(within(dlg).getByText(/Rambut spiky/)).toBeInTheDocument()
  expect(within(dlg).getByText('JH pemberi ilmu, bukan contoh buruk.')).toBeInTheDocument()
  expect(within(dlg).getByText('#F15A24')).toBeInTheDocument()
})

test('drag beyond 5px does not open detail', () => {
  mount()
  const b = screen.getByRole('button', { name: /Mebiso/ })
  fireEvent.pointerDown(b, { clientX: 100, clientY: 100 })
  fireEvent.pointerMove(b, { clientX: 120, clientY: 100 })
  fireEvent.pointerUp(b, { clientX: 120, clientY: 100 })
  fireEvent.click(b)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('Esc closes detail and focus returns', async () => {
  mount()
  const b = screen.getByRole('button', { name: /Ngalup/ })
  await userEvent.click(b)
  await userEvent.keyboard('{Escape}')
  expect(b).toHaveFocus()
})

test('detail is a window carousel: clicking a neighbour brand switches to it', async () => {
  mount()
  await userEvent.click(screen.getByRole('button', { name: /Jagoan Hosting/ }))
  const dlg = screen.getByRole('dialog')
  await userEvent.click(within(dlg).getByRole('button', { name: 'Mebiso' }))
  expect(within(dlg).getByRole('heading', { name: 'Mebiso' })).toBeInTheDocument()
  await userEvent.click(within(dlg).getByRole('button', { name: /brand berikutnya/i }))
  expect(within(dlg).getByRole('heading', { name: 'Ngalup.co' })).toBeInTheDocument()
})
