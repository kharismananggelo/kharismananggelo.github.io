import React from 'react';

export const PROFILE = {
  name: 'Kharisman Anggelo',
  github: 'https://github.com/kharismananggelo',
  email: 'khrsmn123@gmail.com',
};

const GH = PROFILE.github;

/* Doodle drawings. Every path has pathLength="1" so the "draw" animation can run on it. */
const P = (props) => <path pathLength="1" {...props} />;

export const SKILLS = [
  {
    title: 'Mobile',
    blurb: 'Satu kode untuk Android dan iOS.',
    items: ['Flutter', 'Dart'],
    icon: (
      <>
        <P className="s d" d="M12 4h22a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" />
        <P className="s t d" d="M20 36h6" />
      </>
    ),
  },
  {
    title: 'Frontend',
    blurb: 'Tampilan yang rapi dan responsif.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    wide: true,
    icon: (
      <>
        <P className="s d" d="M5 8h36a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" />
        <P className="s t d" d="M2 17h42M9 12.5h.1M14 12.5h.1" />
      </>
    ),
  },
  {
    title: 'Backend',
    blurb: 'API dan logika di sisi server.',
    items: ['PHP', 'Laravel'],
    icon: (
      <>
        <P className="s d" d="M8 6h30a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM8 26h30a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z" />
        <P className="s t d" d="M12 12h.1M12 32h.1" />
      </>
    ),
  },
  {
    title: 'Database',
    blurb: 'Data relasional, online dan offline.',
    items: ['MySQL', 'SQLite'],
    icon: (
      <P className="s d" d="M8 10c0-8 30-8 30 0v24c0 8-30 8-30 0zM8 10c0 8 30 8 30 0M8 22c0 8 30 8 30 0" />
    ),
  },
  {
    title: 'Tools',
    blurb: 'Alat harian untuk bekerja.',
    items: ['Git', 'VS Code'],
    icon: (
      <>
        <P className="s d" d="M8 38L36 10M30 6l10 10-6 2-6-6z" />
        <P className="s t d" d="M8 38l-2 4 4-2" />
      </>
    ),
  },
];

const plane = (
  <>
    <P className="s d" d="M20 118l150-62 40-36 14 6-26 44 34 6 4 12-38 12-32 40-12-6 14-38-70 22-22 28-12-6 10-26z" />
    <P className="s t d" style={{ '--dl': '.9s' }} d="M8 150c40-4 70 10 110 0 24-6 50-4 80 4" />
  </>
);
const clipboard = (
  <>
    <P className="s d" d="M52 30h96v140H52zM82 16h36v26H82z" />
    <P className="s t d" style={{ '--dl': '.6s' }} d="M70 76h60M70 104h60M70 132h38" />
    <P className="s r d" style={{ '--dl': '.9s' }} d="M64 62l7 7 14-17" />
  </>
);
const wallet = (
  <>
    <P className="s d" d="M20 68h150v92H20zM20 68l22-30h106l22 30" />
    <P className="s t d" style={{ '--dl': '.5s' }} d="M130 100h40v28h-40z" />
    <P className="s r d" style={{ '--dl': '.9s' }} d="M196 84a28 28 0 1 0 .1 0M196 70v28M188 78h14c5 0 5 8 0 8h-6c-5 0-5 8 0 8h14" />
  </>
);
const book = (
  <>
    <P className="s d" d="M18 44c30-12 58-6 82 12 24-18 52-24 82-12v110c-30-12-58-6-82 12-24-18-52-24-82-12zM100 56v110" />
    <P className="s t d" style={{ '--dl': '.7s' }} d="M34 70c14-4 28-2 42 6M34 94c14-4 28-2 42 6M124 76c14-8 28-10 42-6M124 100c14-8 28-10 42-6" />
    <P className="s r d" style={{ '--dl': '1.1s' }} d="M150 30l10-16 6 10" />
  </>
);

export const PROJECTS = [
  {
    name: 'SIK Hang Nadim',
    status: 'Full Stack',
    color: 'var(--m1)',
    desc: 'Sistem informasi berbasis web dan mobile dengan Laravel dan Flutter. Satu sistem lengkap dengan antarmuka web dan aplikasi HP.',
    features: ['Web dashboard', 'Aplikasi mobile', 'Autentikasi', 'Manajemen data'],
    tech: ['Laravel', 'Flutter', 'MySQL', 'REST API', 'Bootstrap'],
    url: `${GH}/SIK_hangnadim`,
    art: plane,
    viewBox: '0 0 230 170',
  },
  {
    name: 'Sidontaq',
    status: 'Backend',
    color: 'var(--m2)',
    desc: 'Sistem survei dan pengumpulan data yang dibangun dengan framework Laravel dan database MySQL.',
    features: ['Sistem survei', 'Operasi CRUD', 'Manajemen pengguna', 'Laporan'],
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    url: `${GH}/Sidontaq`,
    art: clipboard,
    viewBox: '0 0 200 190',
  },
  {
    name: 'Money Tracker',
    status: 'Mobile',
    color: 'var(--m4)',
    desc: 'Aplikasi mobile untuk mencatat keuangan pribadi, dibuat dengan Flutter dan SQLite. Data tetap tersimpan saat offline.',
    features: ['Catat pengeluaran', 'Rencana anggaran', 'Visualisasi data', 'Penyimpanan offline'],
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider', 'REST API'],
    url: `${GH}/money_tracker`,
    art: wallet,
    viewBox: '0 0 230 180',
  },
  {
    name: 'BelaKoding Wiki',
    status: 'Full Stack',
    color: 'var(--m3)',
    desc: 'Aplikasi wiki dengan login pengguna dan manajemen konten, dibangun dengan Laravel dan MySQL.',
    features: ['Sistem wiki', 'Login pengguna', 'Manajemen konten', 'Pencarian'],
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'Auth', 'CRUD'],
    url: `${GH}/BelaKoding-Wiki-App`,
    art: book,
    viewBox: '0 0 200 180',
  },
];
