import type { DocStep, I18n, Stage } from './types'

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

// From Beon Animation/README.md "Kebutuhan awal" + studio/package.json.
export interface SetupItem {
  name: string
  version: I18n
  use: I18n
  optional?: boolean
}
export const setupItems: SetupItem[] = [
  {
    name: 'Claude Code',
    version: { id: 'terbaru', en: 'latest' },
    use: { id: 'Menjalankan skill dan menulis animasi. CLI, desktop app, atau VS Code.', en: 'Runs the skills and writes the animation. CLI, desktop app or VS Code.' },
  },
  {
    name: 'Plugin superpowers',
    version: { id: 'marketplace resmi', en: 'official marketplace' },
    use: { id: 'Memahami brief dan brainstorming konsep. Ditawarkan otomatis saat repo dibuka.', en: 'Reads the brief and brainstorms concepts. Offered automatically when the repo opens.' },
  },
  {
    name: 'Node.js',
    version: { id: '≥ 20', en: '≥ 20' },
    use: { id: 'Menjalankan Remotion Studio dan render.', en: 'Runs Remotion Studio and renders.' },
  },
  {
    name: 'Remotion',
    version: { id: '4.0', en: '4.0' },
    use: { id: 'Mesin animasi (React + SVG / three.js). Terpasang lewat npm install.', en: 'The animation engine (React + SVG / three.js). Comes with npm install.' },
  },
  {
    name: 'ffmpeg',
    version: { id: '≥ 6', en: '≥ 6' },
    use: { id: 'Cek hasil render: ffprobe dan contact sheet.', en: 'Checks renders: ffprobe and contact sheets.' },
  },
  {
    name: 'Google Drive tim',
    version: { id: 'akses', en: 'access' },
    use: { id: 'Menyimpan dan mengambil video final.', en: 'Stores and shares the final videos.' },
  },
  {
    name: 'Python 3',
    version: { id: 'opsional', en: 'optional' },
    use: { id: 'Script alat di contoh-style/*/tools/.', en: 'Helper scripts in contoh-style/*/tools/.' },
    optional: true,
  },
  {
    name: 'whisper-cli',
    version: { id: 'opsional', en: 'optional' },
    use: { id: 'Transkrip voice over per kata.', en: 'Word-level voice-over transcripts.' },
    optional: true,
  },
]

export const installCmd = `git clone <url-repo-privat> "Beon Animation"
cd "Beon Animation/studio" && npm install
cd .. && claude
npm --prefix studio run studio   # http://localhost:3100`
