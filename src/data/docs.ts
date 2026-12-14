import type { DocStep, Stage } from './types'

// Condensed from Beon Animation/docs/PANDUAN.md sections 1–4.
export const docSteps: DocStep[] = [
  {
    no: 1,
    title: { id: 'Siapkan folder tugas', en: 'Set up the task folder' },
    body: {
      id: 'Satu folder per tugas, di dalam brand dan kanalnya. Isi naskah + voice over.',
      en: 'One folder per task, inside its brand and channel. Add the script + voice over.',
    },
    example: {
      kind: 'folder',
      text: `JH/REELS-IG/[REELS-IG - 7 Des] Website Skala Besar - Online Editing/
  input/
    naskah.md   ← naskah / brief
    vo.mp3      ← voice over final`,
    },
  },
  {
    no: 2,
    title: { id: 'Beri perintah ke Claude Code', en: 'Tell Claude Code what to make' },
    body: {
      id: 'Sebut folder dan style. Claude memuat skill brand + skill style, lalu mulai.',
      en: 'Name the folder and the style. Claude loads the brand + style skills and starts.',
    },
    example: {
      kind: 'command',
      text: 'Eksekusi folder `JH/REELS-IG/[REELS-IG - 7 Des] Website Skala Besar - Online Editing`, style pixel RPG.',
    },
  },
  {
    no: 3,
    title: { id: 'Tahap 0–5, tiap tahap ACC', en: 'Stages 0–5, approve each one' },
    body: {
      id: 'Claude berhenti di tiap tahap dan menunggu ACC Anda. Tidak ada render sebelum diminta.',
      en: 'Claude stops at every stage and waits for your OK. Nothing renders until you ask.',
    },
  },
  {
    no: 4,
    title: { id: 'Render & upload', en: 'Render & upload' },
    body: {
      id: 'Video final ke Google Drive tim, link di output/LINK.md, lalu commit & push.',
      en: 'Final video to the team Drive, link in output/LINK.md, then commit & push.',
    },
  },
]

export const stages: Stage[] = [
  {
    no: 0,
    name: { id: 'Konsep', en: 'Concept' },
    claudeSends: { id: '3 opsi konsep singkat + rekomendasi', en: '3 short concept options + a pick' },
    youReply: { id: '"Opsi 2, lanjut storyboard"', en: '"Option 2, go to storyboard"' },
  },
  {
    no: 1,
    name: { id: 'Storyboard', en: 'Storyboard' },
    claudeSends: { id: 'docs/01-storyboard.md (tabel per shot)', en: 'docs/01-storyboard.md (one row per shot)' },
    youReply: { id: '"ACC, lanjut preview" / "shot 5 ganti jadi …"', en: '"OK, go to preview" / "change shot 5 to …"' },
  },
  {
    no: 2,
    name: { id: 'Preview', en: 'Preview' },
    claudeSends: { id: '10–15 gambar still di output/preview/', en: '10–15 stills in output/preview/' },
    youReply: { id: '"latarnya terlalu polos, tambah properti"', en: '"background is too plain, add props"' },
  },
  {
    no: 3,
    name: { id: 'Animasi', en: 'Animation' },
    claudeSends: { id: 'Composition baru di Studio (localhost:3100)', en: 'A new composition in Studio (localhost:3100)' },
    youReply: { id: 'Tonton di Studio, beri catatan per detik', en: 'Watch it in Studio, give notes per second' },
  },
  {
    no: 4,
    name: { id: 'Revisi', en: 'Revision' },
    claudeSends: { id: 'Perbaikan sesuai catatan', en: 'Fixes from your notes' },
    youReply: { id: '"detik 12 teks menumpuk" / "sudah oke"', en: '"text overlaps at 0:12" / "looks good"' },
  },
  {
    no: 5,
    name: { id: 'Render', en: 'Render' },
    claudeSends: { id: 'output/final/<nama>.mp4', en: 'output/final/<name>.mp4' },
    youReply: { id: '"render"', en: '"render"' },
  },
]
