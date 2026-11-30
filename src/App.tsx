import { useEffect, useState } from 'react'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, ExpandIcon, XIcon } from 'lucide-react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasBook, EliasProps } from '@/components/ui/elias-author-hero'

const CV_HIGHLIGHTS: EliasBook[] = [
  {
    label: 'Pengalaman Terkini',
    title: 'Frontend Dev',
    coverLines: ['Figma to', 'React.js'],
    topics: ['React', 'Tailwind', 'Motion'],
    art: 'sunrise',
    colors: { cover: '#171412', type: '#f6f4f0', spine: '#ff4829' },
    chapter: 'Agustus – Desember 2026',
    chapterTitle: 'PT Apik Media Inovasi',
    text: 'Mengimplementasikan desain Figma ke React.js lebih dari 10 halaman dengan React Router, Tailwind CSS, dan Framer Motion.',
  },
  {
    label: 'Magang Kemdiktisaintek',
    title: 'DSV Solutions',
    coverLines: ['Warehouse', 'Operations'],
    topics: ['WMS', 'Validasi', 'SOP'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#ff4829' },
    chapter: 'Agustus – Desember 2025',
    chapterTitle: 'Administrasi Staff',
    text: 'Mendukung operasional inbound, outbound, home delivery, kitting, serta scanning dan validasi data pada sistem WMS.',
  },
  {
    label: 'Pendidikan Aktif',
    title: 'UBSI Depok',
    coverLines: ['Teknologi', 'Informasi'],
    topics: ['2023 – Sekarang', 'UI/UX', 'Web'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#ff4829' },
    chapter: 'Universitas Bina Sarana Informatika',
    chapterTitle: 'Teknologi Informasi',
    text: 'Mengembangkan kemampuan analitis dan teknis melalui proyek akademik, seminar, workshop, serta pengembangan web.',
  },
]

const ELIAS_CONFIG: EliasProps = {
  brand: { name: 'Vito Bima', href: '#top' },
  navStatus: { label: 'Depok, ID', detail: 'Open' },
  navLinks: {
    left: [
      { label: 'Profil', href: '#top', active: true },
      { label: 'Pengalaman', href: '#experience' },
    ],
    right: [
      { label: 'Pendidikan', href: '#education' },
      { label: 'Keahlian', href: '#skills' },
    ],
  },
  navCta: { label: 'Kontak', href: 'mailto:vitobimanugraha02@gmail.com' },
  name: { first: 'Vito Bima', last: 'Nugraha' },
  intro: {
    roles: ['Frontend Developer', 'IT Student'],
    headline: ['Figma to code,', 'built with', 'clean craft.'],
    description:
      'Mahasiswa Teknologi Informasi di UBSI dengan fokus implementasi antarmuka Figma ke React.js, Tailwind CSS, dan pengalaman pengguna yang responsif.',
  },
  // Tambahkan foto potret transparan (cut-out) di folder public/ lalu aktifkan prop portrait di bawah ini:
  // portrait: { src: '/portrait.png', alt: 'Vito Bima Nugraha', width: 800, height: 1000 },
  books: CV_HIGHLIGHTS,
  bookCard: {
    href: '#experience',
    open: 'Buka ringkasan',
    close: 'Tutup dan lihat berikutnya',
    folio: 'CV',
  },
  letter: {
    eyebrow: 'Catatan Profil',
    greeting: 'Halo,',
    stamp: 'Siap Kerja',
    postmark: 'Depok',
    seal: 'VB',
    sealing: 'Ringkasan Vito Bima',
    counter: 'Catatan',
    messages: [
      'Saya Vito Bima Nugraha, mahasiswa Teknologi Informasi yang fokus menerjemahkan desain Figma menjadi website React.js yang rapi dan responsif.',
      'Terbiasa bekerja dengan komponen reusable, Tailwind CSS, React Router, Framer Motion, serta kolaborasi Git dan GitHub.',
      'Bertanggung jawab, adaptif terhadap lingkungan baru, dan siap berkontribusi secara tim maupun individual.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/vitobimaaaa' },
    { label: 'Email', href: 'mailto:vitobimanugraha02@gmail.com' },
    { label: 'WhatsApp', href: 'https://wa.me/6281299842843' },
  ],
}

interface ProjectImage {
  src: string
  label: string
  alt: string
}

interface PortfolioProject {
  title: string
  category: string
  description: string
  highlights: string[]
  stack: string[]
  images: ProjectImage[]
  githubUrl?: string
}

const PROJECTS: PortfolioProject[] = [
  {
    title: 'Dracoola Website Redesign',
    category: 'Frontend Development · Figma to React',
    description:
      'Pengembangan ulang website Dracoola Multimedia dengan mengimplementasikan rancangan antarmuka Figma dari tim desain menjadi aplikasi web berbasis React.js yang responsif untuk desktop dan perangkat seluler.',
    highlights: [
      'Mengimplementasikan lebih dari 10 halaman termasuk Home, Domain, Web Hosting, Reseller Hosting, Support, dan Login.',
      'Membangun komponen React yang dapat digunakan kembali serta CSS per halaman agar tata letak, warna, dan tipografi tetap konsisten.',
    ],
    stack: ['React.js', 'Vite', 'React Router', 'Tailwind CSS', 'Framer Motion', 'CSS3'],
    images: [
      {
        src: '/projects/dracoola-home.jpg',
        label: 'Home',
        alt: 'Tampilan halaman utama website Dracoola Multimedia hasil pengembangan ulang dengan React.js',
      },
    ],
    githubUrl: 'https://github.com/vitobimaaaa/FrondEnd_Dracoola',
  },
  {
    title: 'Wedding Organizer BSI — UI/UX Web Design',
    category: 'UI/UX Design · Project Individu Kampus (UAS)',
    description:
      'Ini adalah project individu kampus untuk UAS, berupa perancangan antarmuka UI/UX berbasis web bertema Wedding Organizer (BSI Wedding) menggunakan Figma.',
    highlights: [
      'Merancang halaman Beranda lengkap dengan hero section, pengenalan layanan, keunggulan Wedding Organizer, dan galeri dokumentasi.',
      'Menyusun halaman Tentang Kami, Galeri, Testimoni, dan Catering (paket Menu A, B, dan C) secara lengkap dan konsisten.',
    ],
    stack: ['Figma', 'UI/UX Design', 'Web Design', 'Project UAS', 'Individu'],
    images: [
      {
        src: '/projects/BERANDA1.jpg',
        label: 'Beranda',
        alt: 'Desain UI/UX halaman Beranda Wedding Organizer BSI',
      },
      {
        src: '/projects/TENTANG1.jpg',
        label: 'Tentang Kami',
        alt: 'Desain UI/UX halaman Tentang Kami dan Layanan Wedding Organizer BSI',
      },
      {
        src: '/projects/GALERI.jpg',
        label: 'Galeri',
        alt: 'Desain UI/UX halaman Galeri Wedding Organizer BSI',
      },
      {
        src: '/projects/TESTIMONI.jpg',
        label: 'Testimoni',
        alt: 'Desain UI/UX halaman Testimoni Wedding Organizer BSI',
      },
      {
        src: '/projects/CATERING%20MAKANAN1.jpg',
        label: 'Catering',
        alt: 'Desain UI/UX halaman Catering Wedding Organizer BSI',
      },
    ],
  },
]

const EXPERIENCES = [
  {
    company: 'PT Apik Media Inovasi – Jakarta',
    role: '(Magang) Frontend Developer',
    period: 'Agustus 2026 – Desember 2026',
    stack: [
      'React.js',
      'Vite',
      'React Router',
      'CSS3',
      'Tailwind CSS',
      'Framer Motion',
      'Git',
      'GitHub',
      'AI-Assisted Development',
    ],
    points: [
      'Mengimplementasikan rancangan antarmuka Figma dari tim desain menjadi website berbasis React.js dengan lebih dari 10 halaman, antara lain Beranda, Domain, Web Hosting, Reseller Hosting, dan Support.',
      'Membangun komponen React yang dapat digunakan kembali serta CSS per halaman, sehingga tata letak, warna, dan tipografi konsisten, dengan tampilan responsif untuk desktop dan perangkat seluler.',
      'Menerapkan client-side routing dengan React Router dan transisi antarhalaman dengan Framer Motion, serta mengelola kode sumber dengan Git dan GitHub.',
      'Memanfaatkan AI-Assisted Development untuk mempercepat pengembangan, dengan peninjauan, pengujian, dan perbaikan kode secara mandiri.',
    ],
  },
  {
    company: 'PT DSV Solutions Indonesia – Jakarta',
    role: '(Magang Kemdiktisaintek) Administrasi Staff',
    period: 'Agustus 2025 – Desember 2025',
    stack: ['WMS', 'Inbound / Outbound', 'Kitting', 'SOP Operasional'],
    points: [
      'Mendukung proses operasional gudang meliputi inbound, outbound, dan home delivery sesuai SOP perusahaan.',
      'Melakukan scanning dan validasi data pengiriman pada sistem WMS serta memastikan kesesuaian barang dengan dokumen.',
      'Membantu administrasi pengiriman, kitting, dan shipping confirmation serta berkoordinasi dengan tim operasional.',
    ],
  },
  {
    company: 'PT Pawon Narasa – Bogor',
    role: 'Baker',
    period: 'April 2022 – Desember 2022',
    stack: ['Produksi', 'Quality Control', 'Keamanan Pangan'],
    points: [
      'Melaksanakan proses produksi makanan rumahan mulai dari pengolahan adonan hingga pencetakan produk sesuai standar resep.',
      'Melakukan pengemasan produk secara manual dengan memastikan kerapihan dan kualitas produk.',
      'Menjaga kebersihan area kerja, peralatan, dan produk sesuai standar keamanan pangan.',
    ],
  },
  {
    company: 'PT SiCepat Express Indonesia – Bogor',
    role: 'Sorter',
    period: 'Desember 2020 – Desember 2021',
    stack: ['Distribusi', 'Barcode / QR Scanning', 'Outbound SOP'],
    points: [
      'Melakukan penyortiran paket berdasarkan tujuan pengiriman, rute distribusi, dan jenis layanan.',
      'Melakukan scanning barcode/QR code serta memastikan keakuratan data paket pada sistem.',
      'Menyiapkan paket untuk proses outbound dan memastikan kesiapan pengiriman sesuai SOP.',
    ],
  },
]

const EDUCATION = [
  {
    school: 'Universitas Bina Sarana Informatika – Depok, Indonesia',
    major: 'Teknologi Informasi',
    period: 'Sekarang – 2023',
  },
  {
    school: 'SMK Negeri 1 Cibinong – Bogor, Indonesia',
    major: 'Bisnis Kontruksi dan Properti',
    period: '2017 – 2020',
  },
]

const SKILLS = [
  'Implementasi desain Figma ke code (Figma to code)',
  'React.js, Vite, Tailwind CSS & Framer Motion',
  'Menggunakan Figma pemula dengan baik',
  'Microsoft Office (Word, Excel dan PowerPoint)',
  'Manajemen waktu',
  'Komunikasi tim dan dapat bekerja secara individual',
]

const LANGUAGES = [
  'Berbahasa Indonesia baik dan benar',
  'Berbahasa Inggris pasif (membaca, menulis, dan mendengarkan)',
]

export function App() {
  const [cardImageIndex, setCardImageIndex] = useState<Record<string, number>>({})
  const [narrowImages, setNarrowImages] = useState<Record<string, boolean>>({})
  const [previewState, setPreviewState] = useState<{
    project: PortfolioProject
    imageIndex: number
  } | null>(null)
  const [previewFitWidth, setPreviewFitWidth] = useState(false)

  useEffect(() => {
    if (!previewState) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewState(null)
      } else if (event.key === 'ArrowRight' && previewState.project.images.length > 1) {
        setPreviewState((current) =>
          current
            ? {
                ...current,
                imageIndex: (current.imageIndex + 1) % current.project.images.length,
              }
            : null
        )
      } else if (event.key === 'ArrowLeft' && previewState.project.images.length > 1) {
        setPreviewState((current) =>
          current
            ? {
                ...current,
                imageIndex:
                  (current.imageIndex - 1 + current.project.images.length) %
                  current.project.images.length,
              }
            : null
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [previewState])

  const activePreviewImage = previewState
    ? previewState.project.images[previewState.imageIndex]
    : null

  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#171412] font-['Figtree',ui-sans-serif,system-ui,sans-serif]">
      <Elias {...ELIAS_CONFIG} />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Ringkasan Profil */}
        <section className="border-t border-[#171412]/15 py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase">
                01 / Tentang Saya
              </p>
              <h2 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Profil Singkat
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-3xl text-base leading-relaxed text-[#171412]/85 sm:text-lg">
                Mahasiswa aktif Program Studi Teknologi Informasi dengan latar belakang pendidikan
                Sekolah Menengah Kejuruan di bidang Bisnis Konstruksi Properti. Memiliki pemahaman
                dasar mengenai proses kerja industri serta kemampuan berpikir analitis dan teknis.
                Aktif mengembangkan keterampilan melalui seminar, workshop, dan penyelesaian proyek
                akademik. Terbiasa bekerja secara bertanggung jawab, adaptif terhadap lingkungan
                baru, serta mampu bekerja dalam tim dengan motivasi tinggi untuk memberikan
                kontribusi positif bagi perusahaan.
              </p>
            </div>
          </div>
        </section>

        {/* Pengalaman Kerja dan Magang */}
        <section id="experience" className="border-t border-[#171412]/15 py-16 lg:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase">
                02 / Riwayat Karier
              </p>
              <h2 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Pengalaman Kerja &amp; Magang
              </h2>
            </div>
            <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs tracking-wider text-[#77716e] uppercase">
              2020 — 2026
            </p>
          </div>

          <div className="divide-y divide-[#171412]/12 border-y border-[#171412]/12">
            {EXPERIENCES.map((exp) => (
              <article key={exp.company} className="grid gap-6 py-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs tracking-wider text-[#ff4829] uppercase">
                    {exp.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#171412]">{exp.company}</h3>
                  <p className="mt-1 text-sm font-medium text-[#77716e]">{exp.role}</p>
                </div>

                <div className="lg:col-span-8">
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#171412]/85">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#171412]/15 bg-[#efe9df] px-3 py-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#171412]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pendidikan, Keahlian & Bahasa */}
        <section id="education" className="border-t border-[#171412]/15 py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase">
                03 / Akademik
              </p>
              <h2 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Pendidikan
              </h2>

              <div className="mt-8 space-y-6">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="rounded-lg border border-[#171412]/12 bg-[#efe9df] p-6"
                  >
                    <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs tracking-wider text-[#ff4829] uppercase">
                      {edu.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#171412]">{edu.school}</h3>
                    <p className="mt-1 text-sm text-[#77716e]">{edu.major}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="skills" className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase">
                04 / Kompetensi
              </p>
              <h2 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Keahlian &amp; Bahasa
              </h2>

              <div className="mt-8 rounded-lg border border-[#171412]/12 bg-[#fbf9f5] p-6">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-[#77716e] uppercase">
                  Keahlian
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {SKILLS.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-sm text-[#171412]/85">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <hr className="my-6 border-[#171412]/12" />

                <h3 className="text-xs font-semibold tracking-[0.18em] text-[#77716e] uppercase">
                  Bahasa
                </h3>
                <ul className="mt-4 space-y-2">
                  {LANGUAGES.map((lang) => (
                    <li key={lang} className="flex items-start gap-2.5 text-sm text-[#171412]/85">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171412]" />
                      <span>{lang}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Showcase Proyek & Hasil Karya */}
        <section id="projects" className="border-t border-[#171412]/15 py-16 lg:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#ff4829] uppercase">
                05 / Proyek &amp; Hasil Karya
              </p>
              <h2 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Showcase Proyek
              </h2>
            </div>
            <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-xs tracking-wider text-[#77716e] uppercase">
              0{PROJECTS.length} Proyek Ditampilkan
            </p>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project, index) => {
              const activeIndex = cardImageIndex[project.title] ?? 0
              const activeImage = project.images[activeIndex] ?? project.images[0]
              const isNarrow = narrowImages[activeImage.src] ?? false

              return (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-xl border border-[#171412]/15 bg-[#fbf9f5]"
                >
                  <div className="grid items-stretch lg:grid-cols-12">
                    <div className="flex flex-col bg-[#171412] lg:col-span-7">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewFitWidth(false)
                          setPreviewState({ project, imageIndex: activeIndex })
                        }}
                        aria-label={`Perbesar screenshot ${project.title} - ${activeImage.label}`}
                        className="group relative flex aspect-[16/10] w-full flex-1 cursor-zoom-in items-start justify-center overflow-hidden bg-[#110f0d] text-left"
                      >
                        <img
                          src={activeImage.src}
                          alt={activeImage.alt}
                          loading="lazy"
                          onLoad={(event) => {
                            const narrow = event.currentTarget.naturalWidth < 600
                            setNarrowImages((prev) =>
                              prev[activeImage.src] === narrow
                                ? prev
                                : { ...prev, [activeImage.src]: narrow }
                            )
                          }}
                          className={
                            isNarrow
                              ? 'h-auto w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                              : 'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                          }
                        />
                        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#f6f4f0]/25 bg-[#171412]/80 px-3 py-1.5 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#f6f4f0] backdrop-blur-sm transition-colors group-hover:border-[#ff4829] group-hover:bg-[#ff4829]">
                          <ExpandIcon className="h-3.5 w-3.5" />
                          Perbesar ({activeImage.label})
                        </span>
                      </button>

                      {project.images.length > 1 && (
                        <div className="flex flex-wrap items-center gap-2 border-t border-[#f6f4f0]/10 bg-[#171412] px-4 py-3">
                          <span className="mr-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#f6f4f0]/60 uppercase">
                            Halaman:
                          </span>
                          {project.images.map((img, imgIndex) => {
                            const selected = imgIndex === activeIndex
                            return (
                              <button
                                key={img.label}
                                type="button"
                                onClick={() =>
                                  setCardImageIndex((prev) => ({
                                    ...prev,
                                    [project.title]: imgIndex,
                                  }))
                                }
                                className={`rounded-full px-3 py-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] transition-colors ${
                                  selected
                                    ? 'bg-[#ff4829] text-[#f6f4f0]'
                                    : 'border border-[#f6f4f0]/20 text-[#f6f4f0]/80 hover:border-[#f6f4f0]/50 hover:text-[#f6f4f0]'
                                }`}
                              >
                                {img.label}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] font-medium tracking-[0.16em] text-[#ff4829] uppercase">
                            0{index + 1} · {project.category}
                          </span>
                        </div>

                        <h3 className="mt-3 font-['Inter',ui-sans-serif,system-ui,sans-serif] text-2xl font-black tracking-tight text-[#171412] uppercase">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-[#171412]/85">
                          {project.description}
                        </p>

                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#77716e]">
                          {project.highlights.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span
                                aria-hidden
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#171412]/15 bg-[#efe9df] px-3 py-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#171412]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#171412]/12 pt-5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#171412] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#ff4829]"
                          >
                            Lihat Kode di GitHub
                            <ArrowUpRightIcon className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewFitWidth(false)
                            setPreviewState({ project, imageIndex: activeIndex })
                          }}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                            project.githubUrl
                              ? 'border border-[#171412]/25 text-[#171412] hover:border-[#171412] hover:bg-[#efe9df]'
                              : 'bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829]'
                          }`}
                        >
                          {project.images.length > 1
                            ? `Preview Desain (${project.images.length} Halaman)`
                            : 'Preview Gambar'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}

            <div className="rounded-xl border border-dashed border-[#171412]/20 bg-[#efe9df]/50 px-6 py-5 text-sm text-[#77716e]">
              Proyek lainnya (seperti implementasi Web Wedding Organizer berbasis Laravel, PHP, dan
              CSS) siap ditambahkan pada daftar ini ketika screenshot dan repositorinya tersedia.
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-4 border-t border-[#171412]/15 py-8 text-xs text-[#77716e] sm:flex-row sm:items-center">
          <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] uppercase">
            Vito Bima Nugraha · Depok, Indonesia
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="https://github.com/vitobimaaaa"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#ff4829]"
            >
              github.com/vitobimaaaa
            </a>
            <a
              href="mailto:vitobimanugraha02@gmail.com"
              className="transition-colors hover:text-[#ff4829]"
            >
              vitobimanugraha02@gmail.com
            </a>
            <a href="tel:+6281299842843" className="transition-colors hover:text-[#ff4829]">
              +62 812 9984 2843
            </a>
          </div>
        </footer>
      </div>

      {previewState && activePreviewImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewState.project.title}`}
          onClick={() => setPreviewState(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#f6f4f0]/20 bg-[#171412] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f6f4f0]/15 px-4 py-3 text-[#f6f4f0] sm:px-6">
              <div>
                <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#ff4829] uppercase">
                  {previewState.project.category} · {activePreviewImage.label}
                </p>
                <p className="text-sm font-semibold">{previewState.project.title}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewFitWidth((prev) => !prev)}
                  className="rounded-full border border-[#f6f4f0]/20 px-3 py-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] text-[#f6f4f0]/85 transition-colors hover:border-[#ff4829] hover:text-[#f6f4f0]"
                >
                  {previewFitWidth ? 'Ukuran Asli' : 'Lebar Penuh'}
                </button>
                {previewState.project.images.length > 1 && (
                  <>
                    <div className="hidden items-center gap-1.5 sm:flex">
                      {previewState.project.images.map((img, idx) => (
                        <button
                          key={img.label}
                          type="button"
                          onClick={() =>
                            setPreviewState((current) =>
                              current ? { ...current, imageIndex: idx } : null
                            )
                          }
                          className={`rounded-full px-2.5 py-1 font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] transition-colors ${
                            idx === previewState.imageIndex
                              ? 'bg-[#ff4829] text-[#f6f4f0]'
                              : 'border border-[#f6f4f0]/20 text-[#f6f4f0]/75 hover:text-[#f6f4f0]'
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewState((current) =>
                          current
                            ? {
                                ...current,
                                imageIndex:
                                  (current.imageIndex - 1 + current.project.images.length) %
                                  current.project.images.length,
                              }
                            : null
                        )
                      }
                      aria-label="Halaman sebelumnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f6f4f0]/20 text-[#f6f4f0] transition-colors hover:border-[#ff4829] hover:bg-[#ff4829]"
                    >
                      <ChevronLeftIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewState((current) =>
                          current
                            ? {
                                ...current,
                                imageIndex: (current.imageIndex + 1) % current.project.images.length,
                              }
                            : null
                        )
                      }
                      aria-label="Halaman berikutnya"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f6f4f0]/20 text-[#f6f4f0] transition-colors hover:border-[#ff4829] hover:bg-[#ff4829]"
                    >
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewState(null)}
                  aria-label="Tutup preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f6f4f0]/20 text-[#f6f4f0] transition-colors hover:border-[#ff4829] hover:bg-[#ff4829]"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[calc(90vh-68px)] overflow-auto bg-[#0f0d0c] p-4">
              <img
                src={activePreviewImage.src}
                alt={activePreviewImage.alt}
                className={
                  previewFitWidth
                    ? 'mx-auto h-auto w-full max-w-4xl object-contain'
                    : 'mx-auto h-auto w-auto max-w-full object-contain'
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
