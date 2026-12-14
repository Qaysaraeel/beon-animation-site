import { render, screen, act } from '@testing-library/react'
import { LangProvider, useLang } from './lang'

let api: ReturnType<typeof useLang>
function Probe() {
  api = useLang()
  return <p>{api.t({ id: 'Halo', en: 'Hello' })}</p>
}
const mount = () => render(<LangProvider><Probe /></LangProvider>)

test('default lang is id', () => {
  mount()
  expect(screen.getByText('Halo')).toBeInTheDocument()
})

test('setLang persists to localStorage', () => {
  mount()
  act(() => api.setLang('en'))
  expect(screen.getByText('Hello')).toBeInTheDocument()
  expect(localStorage.getItem('lang')).toBe('en')
})

test('reads saved lang on mount', () => {
  localStorage.setItem('lang', 'en')
  mount()
  expect(screen.getByText('Hello')).toBeInTheDocument()
})

test('t falls back to id when en is empty', () => {
  localStorage.setItem('lang', 'en')
  render(<LangProvider><FallbackProbe /></LangProvider>)
  expect(screen.getByText('Saja')).toBeInTheDocument()
})
function FallbackProbe() {
  const { t } = useLang()
  return <p>{t({ id: 'Saja', en: '' })}</p>
}
