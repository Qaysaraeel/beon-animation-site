import type { I18n } from '../data/types'

export const ui = {
  navHome: { id: 'Beranda', en: 'Home' },
  navBrand: { id: 'Brand', en: 'Brands' },
  navDocs: { id: 'Dokumentasi', en: 'Docs' },
  langSwitchTo: { id: 'Switch to English', en: 'Ganti ke Bahasa Indonesia' },
  github: { id: 'Repo GitHub (privat)', en: 'GitHub repo (private)' },
  status: { id: 'PKL di Beon Intermedia', en: 'Intern at Beon Intermedia' },
} satisfies Record<string, I18n>

export const avatarUi = {
  label: { id: 'Avatar Qaysar, klik untuk ngobrol', en: 'Qaysar avatar, click to chat' },
  // rapid clicks: indexed by how wound up it gets
  combo: [
    { id: 'eh, eh!', en: 'hey, hey!' },
    { id: 'geli tau!', en: 'that tickles!' },
    { id: 'pusiiing…', en: 'so dizzy…' },
  ],
  calmDown: { id: 'udah ah, cukup ya', en: 'okay, that is enough' },
  nudge: { id: 'psst… klik aku', en: 'psst… click me' },
}

export const homeUi = {
  heroTitle: { id: 'Qaysar — workflow animasi AI di Beon', en: 'Qaysar — AI animation workflow at Beon' },
  heroLines: [
    { id: 'Halo, saya Qaysar.', en: "Hi, I'm Qaysar." },
    { id: 'Satu brief, tujuh style animasi.', en: 'One brief, seven animation styles.' },
    { id: 'Claude Code + Remotion, dibangun di Beon.', en: 'Claude Code + Remotion, built at Beon.' },
  ],
  bubbles: [
    { id: 'halo!', en: 'hi!' },
    { id: 'klik videonya!', en: 'click a video!' },
    { id: 'render di M1 Pro, lho', en: 'rendered on an M1 Pro, btw' },
    { id: '7 style, 1 brief', en: '7 styles, 1 brief' },
  ],
  hint: { id: 'Klik salah satu video', en: 'Click any video' },
  loading: { id: 'memuat', en: 'loading' },
  tokenLabel: { id: 'Perkiraan token', en: 'Estimated tokens' },
  tokenNote: { id: 'perkiraan, kuota 5 jam Claude Pro', en: 'estimate, Claude Pro 5-hour quota' },
  renderLabel: { id: 'Lama render (video ±60 dtk)', en: 'Render time (±60 s video)' },
  renderValue: { id: '8–10 menit di MacBook Pro M1 Pro punya Qaysar', en: "8–10 min on Qaysar's MacBook Pro M1 Pro" },
  renderBig: { id: '8–10 menit', en: '8–10 min' },
  renderSub: { id: 'render di MacBook Pro M1 Pro punya Qaysar', en: "render on Qaysar's MacBook Pro M1 Pro" },
  minimize: { id: 'Kecilkan', en: 'Minimize' },
  statToken: { id: 'Token', en: 'Tokens' },
  statRender: { id: 'Render', en: 'Render' },
  statFormat: { id: 'Durasi', en: 'Length' },
  seconds: { id: 'dtk', en: 's' },
  bestFor: { id: 'Cocok untuk', en: 'Best for' },
  tokenShort: { id: 'kuota 5 jam Claude Pro', en: 'Claude Pro 5-hour quota' },
  renderShort: { id: 'MacBook Pro M1 Pro punya Qaysar', en: "Qaysar's MacBook Pro M1 Pro" },
  fullscreen: { id: 'Layar penuh', en: 'Full screen' },
  swipeHint: { id: 'Geser untuk style lain', en: 'Swipe for other styles' },
  close: { id: 'Tutup', en: 'Close' },
  prev: { id: 'Style sebelumnya', en: 'Previous style' },
  next: { id: 'Style berikutnya', en: 'Next style' },
  styleWord: { id: 'Style', en: 'Style' },
} satisfies Record<string, I18n | I18n[]>

export const brandUi = {
  bubbles: [
    { id: 'pilih brand-nya!', en: 'pick a brand!' },
    { id: '3 brand, 3 skill', en: '3 brands, 3 skills' },
    { id: 'logo & palet ikut kebawa', en: 'logo & palette come along' },
    { id: 'talent-nya juga udah siap', en: 'the talent is ready too' },
  ],
  title: { id: 'Brand', en: 'Brands' },
  sub: { id: 'Tiga brand Beon, masing-masing punya skill sendiri.', en: 'Three Beon brands, each with its own skill.' },
  hint: { id: 'Tarik kartunya, atau klik untuk detail', en: 'Drag a card, or click for details' },
  palette: { id: 'Palet', en: 'Palette' },
  talent: { id: 'Talent', en: 'Talent' },
  rules: { id: 'Aturan konsep', en: 'Concept rules' },
  close: { id: 'Tutup', en: 'Close' },
  prev: { id: 'Brand sebelumnya', en: 'Previous brand' },
  next: { id: 'Brand berikutnya', en: 'Next brand' },
} satisfies Record<string, I18n | I18n[]>

export const docsUi = {
  bubbles: [
    { id: 'scroll pelan-pelan ya', en: 'scroll slowly' },
    { id: 'cuma 4 langkah kok', en: 'only 4 steps' },
    { id: 'tiap tahap kamu ACC', en: 'you approve every stage' },
    { id: 'perintahnya tinggal salin', en: 'just copy the commands' },
  ],
  title: { id: 'Dokumentasi', en: 'Docs' },
  sub: { id: 'Dari naskah sampai video jadi, dalam 4 langkah.', en: 'From script to finished video, in 4 steps.' },
  copy: { id: 'Salin', en: 'Copy' },
  copied: { id: 'Tersalin!', en: 'Copied!' },
  claudeSends: { id: 'Claude kirim', en: 'Claude sends' },
  youReply: { id: 'Anda balas', en: 'You reply' },
  stage: { id: 'Tahap', en: 'Stage' },
  intro: {
    id: 'Naskah masuk, Claude Code menulis animasinya di Remotion, saya ACC tiap tahap, lalu render. Begini alurnya.',
    en: 'A script goes in, Claude Code writes the animation in Remotion, I approve every stage, then it renders. Here is how.',
  },
  scroll: { id: 'Scroll', en: 'Scroll' },
  flowTitle: { id: 'Alur kerja', en: 'Workflow' },
  stagesTitle: { id: 'Tahap 0–5, tiap tahap ACC', en: 'Stages 0–5, each one approved' },
  toolsTitle: { id: 'Yang dibutuhkan', en: 'What you need' },
  toolsNote: {
    id: 'Node ≥ 20 · ffmpeg ≥ 6 · Remotion 4.0 · Python 3 & whisper-cli opsional',
    en: 'Node ≥ 20 · ffmpeg ≥ 6 · Remotion 4.0 · Python 3 & whisper-cli optional',
  },
  skillsTitle: { id: 'Skill yang langsung aktif', en: 'Skills that load on their own' },
  skillsStyle: { id: '7 skill style', en: '7 style skills' },
  skillsBrand: { id: '3 skill brand', en: '3 brand skills' },
  startTitle: { id: 'Mulai', en: 'Get started' },
  installTitle: { id: 'Instalasi', en: 'Install' },
} satisfies Record<string, I18n | I18n[]>
