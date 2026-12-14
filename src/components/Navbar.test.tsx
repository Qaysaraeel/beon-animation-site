import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LangProvider } from '../i18n/lang'
import { Navbar } from './Navbar'

const mount = () =>
  render(
    <LangProvider>
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    </LangProvider>,
  )

test('has 3 page links', () => {
  mount()
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
  expect(hrefs).toEqual(expect.arrayContaining(['/', '/brand', '/dokumentasi']))
})

test('github link', () => {
  mount()
  const gh = screen.getByRole('link', { name: /github/i })
  expect(gh).toHaveAttribute('href', 'https://github.com/Qaysaraeel/beon-animation')
  expect(gh).toHaveAttribute('target', '_blank')
  expect(gh.getAttribute('rel')).toContain('noopener')
})

test('lang toggle switches labels', async () => {
  mount()
  expect(screen.getByRole('link', { name: 'Beranda' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: /english/i }))
  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
})
