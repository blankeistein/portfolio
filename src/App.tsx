import { useEffect, useRef, useState } from 'react'
import IconStar from './assets/icons/IconStar'
import IconCoffee from './assets/icons/IconCoffee'
import IconMonitor from './assets/icons/IconMonitor'
import IconPalette from './assets/icons/IconPalette'
import IconWrench from './assets/icons/IconWrench'
import IconMail from './assets/icons/IconMail'
import IconMapPin from './assets/icons/IconMapPin'
import IconGithub from './assets/icons/IconGithub'
import IconHeart from './assets/icons/IconHeart'
import IconSend from './assets/icons/IconSend'
import thumbAbsensi from './assets/thumb-absensi.svg'
import thumbKasir from './assets/thumb-kasir.svg'
import thumbClassChatting from './assets/thumb-class-chatting.webp'
import thumbSquish from './assets/thumb-squish.webp'
import avatar from './assets/avatar.svg'
import heroArrow from './assets/hero-arrow.svg'
import PencilLayer from './components/PencilLayer'

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact'
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
const isIndonesian = () => window.location.pathname === '/id' || window.location.pathname.startsWith('/id/')
const localeText = (id: boolean, english: string, indonesian: string) => id ? indonesian : english

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string
      reset: (widgetId?: string) => void
    }
  }
}

type Project = {
  id: number
  title: string
  desc: [english: string, indonesian: string]
  badge: [english: string, indonesian: string]
  badgeBg: string
  tags: { label: string; bg: string }[]
  thumb: string
  thumbBg: string
  rotate: string
  delay: string
  tapeBg: string
  /** Leave empty for private projects: the card then says the code is private. */
  links: { label: [english: string, indonesian: string]; href: string }[]
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Class Chatting',
    desc: [
      'An Android learning app by Lestari Ilmu, where I work. Students read digital books, watch lesson videos, and chat with their teachers. I designed the app. It has 10,000+ downloads on Google Play.',
      'Aplikasi belajar Android dari Lestari Ilmu, tempat saya bekerja. Siswa bisa membaca buku digital, menonton video materi, dan mengobrol dengan guru. Saya yang mendesain aplikasinya. Sudah diunduh 10 ribu+ kali di Play Store.',
    ],
    badge: ['Education', 'Pendidikan'],
    badgeBg: '',
    tags: [
      { label: 'UI Design', bg: 'bg-[#FFB5CC]' },
      { label: 'Android', bg: 'bg-[#B8E8A0]' },
    ],
    thumb: thumbClassChatting,
    thumbBg: 'bg-[#FFC502]',
    rotate: 'rotate-[0.5deg]',
    delay: '',
    tapeBg: 'bg-[rgba(200,220,255,0.55)]',
    links: [
      { label: ['Open the app', 'Buka aplikasinya'], href: 'https://play.google.com/store/apps/details?id=mgt.li.classchatting' },
    ],
  },
  {
    id: 2,
    title: 'Squish UI',
    desc: [
      'An open source library of 80+ React components for shadcn/ui. Every button drops when pressed and springs back, and one base colour restyles the whole theme. There is a Flutter version on pub.dev too.',
      'Library open source berisi 80+ komponen React untuk shadcn/ui. Setiap tombol turun saat ditekan lalu memantul kembali, dan satu warna dasar mengubah seluruh tema. Versi Flutter-nya tersedia di pub.dev.',
    ],
    badge: ['Open source', 'Open source'],
    badgeBg: 'bg-[#FFE566]',
    tags: [
      { label: 'React', bg: 'bg-[#FFCBA4]' },
      { label: 'TypeScript', bg: 'bg-[#A8D4F5]' },
      { label: 'Tailwind CSS', bg: 'bg-[#B8E8A0]' },
      { label: 'Flutter', bg: '' },
    ],
    thumb: thumbSquish,
    thumbBg: 'bg-[#EAF5FE]',
    rotate: '-rotate-[0.8deg]',
    delay: '',
    tapeBg: 'bg-[rgba(200,220,255,0.55)]',
    links: [
      { label: ['Live demo', 'Lihat demo'], href: 'https://squish-ui-eight.vercel.app/' },
      { label: ['Code', 'Kode'], href: 'https://github.com/blankeistein/squish-ui' },
    ],
  },
  {
    id: 3,
    title: 'SajiOS',
    desc: [
      'One system for a whole restaurant: checkout, kitchen display, ingredient stock, payroll, and profit and loss. The Android checkout app keeps taking orders when the internet drops, then syncs them once it is back.',
      'Satu sistem untuk seluruh operasional restoran: kasir, layar dapur, stok bahan, gaji karyawan, sampai laba rugi. Aplikasi kasir Android-nya tetap mencatat pesanan saat internet mati, lalu menyinkronkannya begitu tersambung lagi.',
    ],
    badge: ['Restaurant', 'Restoran'],
    badgeBg: 'bg-[#FFCBA4]',
    tags: [
      { label: 'Laravel', bg: 'bg-[#B8E8A0]' },
      { label: 'React', bg: 'bg-[#FFCBA4]' },
      { label: 'TypeScript', bg: 'bg-[#A8D4F5]' },
      { label: 'Flutter', bg: '' },
    ],
    thumb: thumbKasir,
    thumbBg: 'bg-[#FFF3EE]',
    rotate: 'rotate-[0.6deg]',
    delay: 'delay-150',
    tapeBg: 'bg-[rgba(255,200,180,0.5)]',
    links: [],
  },
  {
    id: 4,
    title: 'Presensia',
    desc: [
      'An attendance and HR app. Staff clock in at a kiosk that recognises their face, while leave, overtime, salary advances, payslips, and income tax are all handled in one place.',
      'Aplikasi absensi dan HR. Karyawan absen di kios yang mengenali wajah mereka, sedangkan cuti, lembur, kasbon, slip gaji, dan PPh 21 diurus di satu tempat.',
    ],
    badge: ['HR', 'HR'],
    badgeBg: 'bg-[#A8D4F5]',
    tags: [
      { label: 'Laravel', bg: 'bg-[#B8E8A0]' },
      { label: 'React', bg: 'bg-[#FFCBA4]' },
      { label: 'TypeScript', bg: 'bg-[#A8D4F5]' },
      { label: 'Inertia', bg: '' },
    ],
    thumb: thumbAbsensi,
    thumbBg: 'bg-[#F0FAF8]',
    rotate: '-rotate-[0.4deg]',
    delay: 'delay-300',
    tapeBg: 'bg-[rgba(168,212,245,0.5)]',
    links: [],
  },
]

const earlierWork: { title: [english: string, indonesian: string]; desc: [english: string, indonesian: string]; href?: string }[] = [
  {
    title: ['Lestari Ilmu website', 'Website Lestari Ilmu'],
    desc: ['The website of the publisher I work for.', 'Website penerbit tempat saya bekerja.'],
    href: 'https://lestariilmu.id',
  },
  {
    title: ['Mojosemi Forest Park attendance', 'Absensi Mojosemi Forest Park'],
    desc: ['A web attendance app for a nature park in Magetan.', 'Aplikasi absensi berbasis web untuk tempat wisata alam di Magetan.'],
  },
  {
    title: ['Restaurant checkout app', 'Kasir rumah makan'],
    desc: ['A checkout app I later redesigned from scratch as SajiOS.', 'Aplikasi kasir yang kemudian saya rancang ulang dari nol menjadi SajiOS.'],
  },
  {
    title: ['Madigondo village website', 'Website Desa Madigondo'],
    desc: ['I helped build the village website.', 'Saya ikut membantu membuat website desa ini.'],
  },
]

const skillCategories = [
  {
    icon: <IconMonitor className="w-4 h-4" />,
    iconBg: 'bg-[#B8E8A0]',
    title: ['Back-End', 'Back-End'],
    rotate: '-rotate-[0.5deg]',
    delay: '',
    skills: [
      { name: 'PHP', logo: 'php' },
      { name: 'Laravel', logo: 'laravel' },
      { name: 'Python', logo: 'python' },
      { name: 'Flask', logo: 'flask' },
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'MySQL', logo: 'mysql' },
    ],
  },
  {
    icon: <IconPalette className="w-4 h-4" />,
    iconBg: 'bg-[#A8D4F5]',
    title: ['Front-End', 'Front-End'],
    rotate: 'rotate-[0.6deg]',
    delay: 'delay-100',
    skills: [
      { name: 'React', logo: 'react' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css3' },
    ],
  },
  {
    icon: <IconWrench className="w-4 h-4" />,
    iconBg: 'bg-[#FFB5CC]',
    title: ['Tools & Cloud', 'Tools & Cloud'],
    rotate: '-rotate-[0.3deg]',
    delay: 'delay-200',
    skills: [
      { name: 'Git', logo: 'git' },
      { name: 'Linux', logo: 'linux' },
      { name: 'Firebase', logo: 'firebase' },
      { name: 'Google Cloud', logo: 'googlecloud' },
      { name: 'Figma', logo: 'figma' },
      { name: 'WordPress', logo: 'wordpress' },
    ],
  },
  {
    icon: <IconStar className="w-4 h-4" />,
    iconBg: 'bg-[#FFE566]',
    title: ['Currently Learning', 'Sedang Dipelajari'],
    rotate: 'rotate-[0.4deg]',
    delay: 'delay-300',
    skills: [
      { name: 'Flutter', logo: 'flutter' },
      { name: 'Kotlin', logo: 'kotlin' },
      { name: 'Go', logo: 'go' },
      { name: 'Rust', logo: 'rust' },
    ],
  },
]

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('opacity-100', 'translate-y-0')
            e.target.classList.remove('opacity-0', 'translate-y-6')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function FadeIn({ children, delay = '', className = '' }: { children: React.ReactNode; delay?: string; className?: string }) {
  const ref = useFadeIn()
  return (
    <div ref={ref} className={`opacity-0 translate-y-6 transition-all duration-700 ${delay} ${className}`}>
      {children}
    </div>
  )
}

function SecHeading({ children, underlineColor }: { children: React.ReactNode; underlineColor: string }) {
  return (
    <h2 className="font-caveat text-5xl font-bold text-[#1E1810] mb-10 relative inline-block">
      {children}
      <svg className="absolute -bottom-2 left-0 w-full overflow-visible" viewBox="0 0 200 12" height="12" fill="none">
        <path d="M2 8 Q50 3 100 7 Q150 11 198 6" stroke={underlineColor} strokeWidth="6" strokeLinecap="round" />
      </svg>
    </h2>
  )
}

function Nav() {
  const id = isIndonesian()
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const navLinks = [['#about', localeText(id, 'About', 'Tentang')], ['#projects', localeText(id, 'Projects', 'Proyek')], ['#skills', localeText(id, 'Skills', 'Keahlian')], ['#contact', localeText(id, 'Contact', 'Kontak')]] as const

  // Close menu on nav link click
  const handleNavClick = () => setOpen(false)

  // Highlight the link for the section currently being read.
  useEffect(() => {
    const updateActiveLink = () => {
      const readingLine = window.innerHeight * 0.35
      const activeSection = [...navLinks]
        .map(([href]) => ({ href, top: document.querySelector(href)?.getBoundingClientRect().top ?? Infinity }))
        .filter(({ top }) => top <= readingLine)
        .at(-1)

      setActiveHref(activeSection?.href ?? null)
    }

    updateActiveLink()
    window.addEventListener('scroll', updateActiveLink, { passive: true })
    window.addEventListener('resize', updateActiveLink)
    return () => {
      window.removeEventListener('scroll', updateActiveLink)
      window.removeEventListener('resize', updateActiveLink)
    }
  }, [])

  // Close menu on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      const nav = document.getElementById('main-nav')
      if (nav && !nav.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <nav id="main-nav" className="sticky top-0 z-100 bg-[rgba(255,252,240,0.92)] backdrop-blur-md border-b-2 border-[#1E1810] px-5 sm:px-10 md:px-20 py-3 flex items-center justify-between">
      <a href="#" className="font-caveat text-2xl font-bold text-[#1E1810] no-underline relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-[3px] after:bg-[#FFE566] after:rounded-sm after:-rotate-1">
        blankeistein.dev
      </a>

      {/* Desktop menu */}
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map(([href, label]) => {
          const isActive = activeHref === href
          return (
          <li key={href}>
            <a
              href={href}
              onClick={() => setActiveHref(href)}
              aria-current={isActive ? 'page' : undefined}
              className={`font-caveat text-xl font-semibold no-underline relative px-1 py-0.5 transition-colors duration-200 hover:text-[#1E1810] group ${isActive ? 'text-[#1E1810]' : 'text-[#3E3428]'}`}
            >
              <span className={`absolute inset-0 bg-[#FFE566] origin-left transition-transform duration-300 rounded-sm rotate-[-0.5deg] -z-10 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              {label}
            </a>
          </li>
          )
        })}
      </ul>

      <a href={`${id ? '/' : '/id/'}${window.location.hash}`} className="hidden md:block font-caveat text-lg font-bold text-[#1E1810] no-underline border-2 border-[#1E1810] rounded-[5px_8px_6px_7px] px-2.5 py-0.5 bg-[#FFFCF0] hover:bg-[#FFE566]" aria-label={localeText(id, 'Switch to Indonesian', 'Ganti ke bahasa Inggris')}>
        {id ? 'EN' : 'ID'}
      </a>

      {/* Hamburger button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] border-2 border-[#1E1810] rounded-[6px_10px_8px_6px] bg-[#FFFCF0] cursor-pointer"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span className={`block w-5 h-[2.5px] bg-[#1E1810] rounded transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7.5px]' : ''}`} />
        <span className={`block w-5 h-[2.5px] bg-[#1E1810] rounded transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
        <span className={`block w-5 h-[2.5px] bg-[#1E1810] rounded transition-all duration-300 origin-center ${open ? '-rotate-45 translate-y-[-7.5px]' : ''}`} />
      </button>

      {/* Mobile dropdown */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-[rgba(255,252,240,0.97)] backdrop-blur-md border-b-2 border-[#1E1810] overflow-hidden transition-all duration-300 ${open ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="flex flex-col list-none px-5 py-3 gap-1">
        {navLinks.map(([href, label]) => {
          const isActive = activeHref === href
          return (
          <li key={href}>
            <a
              href={href}
              onClick={() => { handleNavClick(); setActiveHref(href) }}
              aria-current={isActive ? 'page' : undefined}
              className={`font-caveat text-2xl font-semibold no-underline block px-3 py-2 rounded-[5px_9px_7px_6px] transition-colors duration-200 hover:bg-[#FFE566] hover:text-[#1E1810] ${isActive ? 'bg-[#FFE566] text-[#1E1810]' : 'text-[#3E3428]'}`}
            >
              {label}
            </a>
          </li>
          )
        })}
          <li><a href={`${id ? '/' : '/id/'}${window.location.hash}`} className="font-caveat text-2xl font-semibold text-[#3E3428] no-underline block px-3 py-2">{id ? 'English' : 'Indonesia'}</a></li>
        </ul>
      </div>
    </nav>
  )
}

function Hero() {
  const id = isIndonesian()
  return (
    <section id="hero" className="min-h-[92vh] flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16 pt-12 md:pt-20 pb-12 px-5 sm:px-10 md:px-16 max-w-[1100px] mx-auto">
      {/* Hero text — rendered immediately, no fade-in to avoid hiding LCP element */}
      <div className="flex-1 text-center md:text-left">
        <p className="font-caveat text-xl text-[#5C4F3D] mb-2 flex items-center justify-center md:justify-start gap-2">
          <span className="inline-block animate-wave">👋</span>
          {localeText(id, 'Hello, I am', 'Halo, saya')}
        </p>
        <h1 className="font-caveat text-[clamp(44px,9vw,76px)] font-bold leading-[1.05] text-[#1E1810] mb-3">
          <span className="relative inline-block before:content-[''] before:absolute before:bottom-1 before:-left-1 before:-right-1 before:h-9 before:bg-[#FFE566] before:-z-10 before:rotate-[-1.5deg] before:rounded-sm">Andika</span> Bagus Saputro
        </h1>
        <p className="font-caveat text-2xl md:text-3xl text-[#3E3428] mb-6">
          {localeText(id, 'A', 'Seorang')}{' '}
          <span className="inline-block bg-[#A8D4F5] px-3 py-0.5 rounded-[4px_8px_3px_9px] border-2 border-[#1E1810] rotate-[-0.8deg] font-semibold">
            Full-Stack Web Developer
          </span>
        </p>
        <p className="text-[16px] md:text-[17px] text-[#3E3428] leading-[1.8] max-w-[480px] mb-9 mx-auto md:mx-0">
          {localeText(id, 'I like turning ideas and everyday problems into apps that are easy to use. Web is my main focus, and I am now branching out into mobile.', 'Saya suka mengubah ide dan masalah sehari-hari menjadi aplikasi yang enak dipakai. Fokus utama saya di web, dan sekarang mulai merambah ke mobile.')}
        </p>
        <div className="flex gap-4 flex-wrap justify-center md:justify-start">
          <a href="#projects" className="font-caveat text-xl font-bold px-7 py-2.5 border-[2.5px] border-[#1E1810] rounded-[6px_12px_8px_10px] bg-[#1E1810] text-[#FFFCF0] no-underline transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1E1810]">
            {localeText(id, 'View Projects →', 'Lihat Proyek →')}
          </a>
          <a href="#contact" className="font-caveat text-xl font-bold px-7 py-2.5 border-[2.5px] border-[#1E1810] rounded-[6px_12px_8px_10px] text-[#1E1810] no-underline transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1E1810]">
            {localeText(id, 'Contact Me', 'Hubungi Saya')}
          </a>
        </div>
      </div>

      {/* Hero avatar — also rendered immediately */}
      <div className="shrink-0 relative w-[220px] h-[220px] md:w-[280px] md:h-[280px] mx-auto md:mx-0">
        <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 -rotate-3 w-20 h-6 bg-[rgba(200,220,255,0.55)] border border-[rgba(100,120,200,0.25)] rounded-sm" />
        <div className="w-[200px] h-[200px] md:w-[250px] md:h-[250px] border-[3px] border-[#1E1810] rounded-[46%_54%_52%_48%/48%_46%_54%_52%] overflow-hidden relative bg-[#FFF8E1] flex items-center justify-center shadow-[6px_6px_0_#1E1810] rotate-2">
          <img src={avatar} alt={localeText(id, 'Illustration of Andika with a laptop', 'Ilustrasi Andika dengan laptop')} width="160" height="160" fetchPriority="high" className="w-32 h-32 md:w-40 md:h-40" />
        </div>
        <span className="absolute -top-2.5 right-2.5 font-caveat text-3xl font-bold text-[#1E1810] rotate-20">
          <IconStar className="w-7 h-7" />
        </span>
        <img src={heroArrow} alt="" aria-hidden="true" className="absolute bottom-8 -right-10 w-20 rotate-25 opacity-50 hidden md:block" />
      </div>
    </section>
  )
}

function About() {
  const id = isIndonesian()
  return (
    <section id="about" className="py-16 md:py-20 px-5 sm:px-10 md:px-16 max-w-[1100px] mx-auto relative">
      <span className="font-caveat text-lg text-[#5C4F3D] mb-1.5 block">// 01</span>
      <SecHeading underlineColor="#FFE566">{localeText(id, 'About Me', 'Tentang Saya')}</SecHeading>
      <FadeIn>
        <div className="border-[2.5px] border-[#1E1810] rounded-[8px_12px_10px_6px] p-6 md:p-10 bg-[#FFF8E1] relative max-w-[760px] shadow-[5px_5px_0_#1E1810] rotate-[-0.4deg]">
          <div className="absolute -top-3.5 left-10 w-5 h-5 bg-[#FFB5CC] rounded-full border-2 border-[#1E1810] shadow-[1px_2px_0_#1E1810]" />
          <p className="text-[16px] md:text-[17px] leading-[1.9] text-[#3E3428] mb-4">
            {id ? <>Saya sudah belajar pemrograman selama tujuh tahun. Awalnya dari HTML, CSS, dan JavaScript, lalu berlanjut ke PHP, <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">Laravel</strong>, dan <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">React</strong>. Sekarang sebagian besar proyek web saya tulis dengan TypeScript.</> : <>I have been learning to program for seven years. I started with HTML, CSS, and JavaScript, then moved on to PHP, <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">Laravel</strong>, and <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">React</strong>. These days I write most of my web projects in TypeScript.</>}
          </p>
          <p className="text-[16px] md:text-[17px] leading-[1.9] text-[#3E3428]">
            {id ? <>Saya juga memakai <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">Python</strong> untuk membuat API dengan Flask, web scraping, dan tool yang mengotomatiskan pekerjaan berulang. Saat ini saya sedang mendalami Flutter untuk aplikasi mobile, sambil belajar Go dan Rust.</> : <>I also use <strong className="font-caveat text-lg font-bold bg-[#B8E8A0] px-1.5 rounded text-[#1E1810]">Python</strong> for Flask APIs, web scraping, and tools that automate repetitive work. Right now I am getting deeper into Flutter for mobile apps, and learning Go and Rust along the way.</>}
          </p>
          <div className="flex gap-4 flex-wrap mt-8 justify-center sm:justify-start">
            {[
              { num: '7', label: localeText(id, 'Years of Learning', 'Tahun Belajar'), rot: '-rotate-1' },
              { num: '10+', label: localeText(id, 'Projects Built', 'Proyek Dibuat'), rot: 'rotate-[0.8deg]' },
              { num: '80+', label: localeText(id, 'Open Source Components', 'Komponen Open Source'), rot: '-rotate-[0.5deg]' },
            ].map((s) => (
              <div key={s.label} className={`bg-[#FFFCF0] border-2 border-[#1E1810] rounded-[6px_10px_8px_4px] px-5 py-4 text-center min-w-[110px] ${s.rot} shadow-[3px_3px_0_#1E1810] transition-all duration-200 hover:rotate-0 hover:scale-[1.03] hover:shadow-[5px_5px_0_#1E1810]`}>
                <span className="font-caveat text-4xl font-bold text-[#1E1810] block">{s.num}</span>
                <span className="text-sm text-[#5C4F3D]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
      <span className="font-caveat text-2xl absolute top-16 right-5 md:right-20 text-[#8B7D6B] rotate-15 pointer-events-none select-none">
        <IconStar className="w-6 h-6" />
      </span>
    </section>
  )
}

function Projects() {
  const id = isIndonesian()
  return (
    <section id="projects" className="py-16 md:py-20 px-5 sm:px-10 md:px-16 max-w-[1100px] mx-auto">
      <span className="font-caveat text-lg text-[#5C4F3D] mb-1.5 block">// 02</span>
      <SecHeading underlineColor="#A8D4F5">{localeText(id, 'Recent Projects', 'Proyek Terbaru')}</SecHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 mt-2 items-start">
        {projects.map((p) => (
          <FadeIn key={p.id} delay={p.delay}>
            <div className={`border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_12px] bg-[#FFF8E1] relative shadow-[5px_5px_0_#1E1810] transition-all duration-200 ${p.rotate} hover:rotate-0! hover:-translate-y-1 hover:shadow-[8px_8px_0_#1E1810]`}>
              <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2 w-[70px] h-[22px] ${p.tapeBg} border border-[rgba(100,120,200,0.3)] rounded-sm z-2`} />
              <div className={`w-full h-[200px] md:h-[250px] border-b-[2.5px] border-[#1E1810] relative overflow-hidden ${p.thumbBg}`}>
                {p.links[0] ? (
                  // Same target as the first button below, so keyboard and screen reader users only meet it once.
                  <a href={p.links[0].href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block w-full h-full">
                    <img src={p.thumb} alt="" className="w-full h-full object-cover object-top" />
                  </a>
                ) : (
                  <img src={p.thumb} alt={localeText(id, `Preview of ${p.title}`, `Gambaran ${p.title}`)} className="w-full h-full object-cover object-top" />
                )}
                <span className={`absolute top-3 right-3 font-caveat text-[13px] font-bold px-2.5 py-0.5 border-2 border-[#1E1810] rounded-full ${p.badgeBg || 'bg-[#FFFCF0]'}`}>
                  {p.badge[id ? 1 : 0]}
                </span>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-caveat text-2xl font-bold text-[#1E1810] mb-2.5 leading-tight">{p.title}</h3>
                <p className="text-[15px] text-[#3E3428] leading-[1.75] mb-4">{p.desc[id ? 1 : 0]}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <span key={t.label} className={`font-caveat text-[15px] px-3 py-0.5 border-2 border-[#1E1810] rounded-full font-semibold ${t.bg || 'bg-[#FFFCF0]'}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
                {p.links.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {p.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="font-caveat text-base font-bold px-4 py-1.5 border-2 border-[#1E1810] rounded-[5px_8px_6px_7px] bg-[#1E1810] text-[#FFFCF0] no-underline transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1E1810]">{link.label[id ? 1 : 0]}</a>
                    ))}
                  </div>
                ) : (
                  <p className="font-caveat text-base font-semibold text-[#5C4F3D]">{localeText(id, 'Private code', 'Kode privat')}</p>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
      <FadeIn className="mt-14">
        <h3 className="font-caveat text-3xl font-bold text-[#1E1810] mb-4">{localeText(id, 'Earlier work', 'Pernah saya kerjakan')}</h3>
        <ul className="list-none border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_12px] bg-[#FFF8E1] shadow-[5px_5px_0_#1E1810] px-5 md:px-7 divide-y-2 divide-dashed divide-[#D4C9A8]">
          {earlierWork.map((w) => (
            <li key={w.title[0]} className="py-4 sm:grid sm:grid-cols-[1fr_1.4fr] sm:gap-6 sm:items-baseline">
              <span className="font-caveat text-xl font-bold text-[#1E1810] block">
                {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="text-[#1E1810] underline decoration-2 underline-offset-4 hover:bg-[#FFE566]">{w.title[id ? 1 : 0]}</a> : w.title[id ? 1 : 0]}
              </span>
              <span className="text-[15px] text-[#3E3428] leading-[1.75]">{w.desc[id ? 1 : 0]}</span>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  )
}

function Skills() {
  const id = isIndonesian()
  return (
    <section id="skills" className="py-16 md:py-20 px-5 sm:px-10 md:px-16 max-w-[1100px] mx-auto">
      <span className="font-caveat text-lg text-[#5C4F3D] mb-1.5 block">// 03</span>
      <SecHeading underlineColor="#FFB5CC">{localeText(id, 'Skills', 'Keahlian')}</SecHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
        {skillCategories.map((cat) => (
          <FadeIn key={cat.title[0]} delay={cat.delay}>
            <div className={`border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_6px] px-5 md:px-7 py-6 bg-[#FFF8E1] shadow-[4px_4px_0_#1E1810] ${cat.rotate}`}>
              <div className="font-caveat text-xl font-bold text-[#1E1810] mb-4 flex items-center gap-2.5">
                <div className={`w-8 h-8 border-2 border-[#1E1810] rounded-full flex items-center justify-center text-base shrink-0 ${cat.iconBg}`}>
                  {cat.icon}
                </div>
                {cat.title[id ? 1 : 0]}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {cat.skills.map((sk) => (
                  <div key={sk.name} className="flex items-center gap-2.5 rounded-[7px_10px_8px_6px] border-2 border-[#1E1810] bg-[#FFFCF0] px-2.5 py-2 transition-transform duration-150 hover:-translate-y-0.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px_9px_6px_8px] border-2 border-[#1E1810] bg-white p-1.5">
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${sk.logo}/${sk.logo}-original.svg`}
                        alt={`${sk.name} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[15px] leading-tight text-[#3E3428]">{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const id = isIndonesian()
  const ref = useRef<HTMLButtonElement | null>(null);
  const state = { succeeded: false }
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<HTMLDivElement>(null)
  const turnstileWidgetId = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || turnstileWidgetId.current) return
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        action: 'contact',
        callback: (token: string) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      })
    }

    const script = document.querySelector<HTMLScriptElement>('script[src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"]')
    if (script) {
      script.addEventListener('load', renderWidget)
      renderWidget()
      return () => script.removeEventListener('load', renderWidget)
    }

    const newScript = document.createElement('script')
    newScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    newScript.async = true
    newScript.addEventListener('load', renderWidget)
    document.head.appendChild(newScript)
    return () => newScript.removeEventListener('load', renderWidget)
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!turnstileToken) {
      setStatus('error')
      return
    }
    setStatus('sending')
    const form = event.currentTarget

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), turnstileToken }),
      })
      if (!response.ok) throw new Error('Unable to send message')
      form.reset()
      setStatus('success')
      setTurnstileToken('')
      window.turnstile?.reset(turnstileWidgetId.current)
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => {
    if (state.succeeded) {
      const btn = ref.current;
      if (!btn) return;

      btn.innerHTML = '✓ Terkirim!'
      btn.style.background = '#2a7a4f'
      setTimeout(() => {
        btn.innerHTML = 'Kirim Pesan <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline;width:1.25rem;height:1.25rem;margin-left:0.5rem"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>'
        btn.style.background = ''
      }, 3000)
    }

  }, [state])


  return (
    <section id="contact" className="py-16 md:py-20 px-5 sm:px-10 md:px-16 max-w-[1100px] mx-auto relative">
      <span className="font-caveat text-lg text-[#5C4F3D] mb-1.5 block">// 04</span>
      <SecHeading underlineColor="#B8E8A0">{localeText(id, 'Contact Me', 'Hubungi Saya')}</SecHeading>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 md:gap-12 items-start">
        <FadeIn>
          <p className="text-base leading-[1.8] text-[#3E3428] mb-7">
            {localeText(id, 'Need an app built, or have manual work you want automated? Tell me about it. I usually reply within 24 hours.', 'Butuh aplikasi, atau punya pekerjaan manual yang ingin diotomatiskan? Ceritakan ke saya. Biasanya saya balas dalam 24 jam.')}
          </p>
          {[
            { icon: <IconMail className="w-5 h-5" />, text: 'dev.blankeistein@gmail.com' },
            { icon: <IconMapPin className="w-5 h-5" />, text: localeText(id, 'Magetan, East Java, Indonesia', 'Magetan, Jawa Timur, Indonesia') },
            { icon: <IconGithub className="w-5 h-5" />, text: 'github.com/blankeistein' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3.5 mb-4 text-base text-[#3E3428]">
              <div className="w-10 h-10 border-2 border-[#1E1810] rounded-[8px_12px_8px_10px] flex items-center justify-center text-lg bg-[#FFFCF0] shrink-0">
                {item.icon}
              </div>
              <span className="break-all sm:break-normal">{item.text}</span>
            </div>
          ))}
          <div className="mt-8 p-5 border-2 border-dashed border-[#8B7D6B] rounded-[8px_14px_10px_6px] bg-[#FFF8E1] rotate-[-0.6deg] max-w-[320px]">
            <p className="font-caveat text-lg text-[#3E3428] leading-normal">
              {localeText(id, 'Not sure what you need yet? Just describe the problem, and we can work out the solution together.', 'Belum yakin butuh apa? Ceritakan saja masalahnya, nanti kita cari solusinya bareng.')}
            </p>
          </div>
        </FadeIn>
        <FadeIn delay="delay-150">
          <form className="border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_12px] p-6 md:p-8 bg-[#FFF8E1] shadow-[5px_5px_0_#1E1810] rotate-[0.4deg] relative" onSubmit={handleSubmit}>
            <div className="absolute -top-3.5 right-9 w-5 h-5 bg-[#FFCBA4] rounded-full border-2 border-[#1E1810] shadow-[1px_2px_0_#1E1810]" />
            {[
              { label: localeText(id, 'Name', 'Nama'), name: 'nama', type: 'text', placeholder: localeText(id, 'Your name', 'Nama kamu') },
              { label: 'Email', name: 'email', type: 'email', placeholder: 'email@example.com' },
              { label: localeText(id, 'Subject', 'Subjek'), name: 'subjek', type: 'text', placeholder: localeText(id, 'e.g. Attendance app for my office', 'Misalnya: aplikasi absensi kantor') },
            ].map((f) => (
              <div key={f.label} className="mb-5 space-y-1">
                <label className="font-caveat text-lg font-bold block mb-1.5 text-[#1E1810]">{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  name={f.name}
                  className="w-full font-patrick text-[15px] px-3.5 py-2.5 border-2 border-[#1E1810] rounded-[5px_9px_7px_6px] bg-[#FFFCF0] text-[#1E1810] outline-none transition-shadow duration-150 focus:shadow-[3px_3px_0_#1E1810]"
                />
              </div>
            ))}
            <div className="mb-5">
              <label className="font-caveat text-lg font-bold block mb-1.5 text-[#1E1810]">{localeText(id, 'Message', 'Pesan')}</label>
              <textarea
                placeholder={localeText(id, 'What do you need, and how do you handle it today?', 'Apa yang kamu butuhkan, dan sekarang dikerjakan dengan cara apa?')}
                className="w-full font-patrick text-[15px] px-3.5 py-2.5 border-2 border-[#1E1810] rounded-[5px_9px_7px_6px] bg-[#FFFCF0] text-[#1E1810] outline-none transition-shadow duration-150 focus:shadow-[3px_3px_0_#1E1810] min-h-[110px] resize-y"
                name="message"
              />
            </div>
            <div className="mb-5">
              {TURNSTILE_SITE_KEY ? <div ref={turnstileRef} /> : <p className="text-sm text-red-600">{localeText(id, 'This form is not available right now. Please email me instead.', 'Form ini sedang tidak bisa dipakai. Silakan kirim lewat email.')}</p>}
            </div>
            <button type="submit" disabled={status === 'sending'} className="w-full font-caveat text-2xl font-bold py-3 bg-[#1E1810] text-[#FFFCF0] border-[2.5px] border-[#1E1810] rounded-[6px_12px_8px_10px] cursor-pointer transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#8B7D6B] flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70">
              {status === 'sending' ? localeText(id, 'Sending...', 'Mengirim...') : status === 'success' ? localeText(id, '✓ Sent!', '✓ Terkirim!') : localeText(id, 'Send Message', 'Kirim Pesan')} <IconSend className="w-5 h-5" />
            </button>
            {status === 'error' && <p className="mt-3 text-center text-red-600">{localeText(id, 'Your message was not sent. Please try again, or email me directly.', 'Pesan belum terkirim. Coba lagi, atau kirim langsung lewat email.')}</p>}
          </form>
        </FadeIn>
      </div>
      <span className="font-caveat text-4xl absolute bottom-10 right-5 md:right-16 text-[#8B7D6B] rotate-[-10deg] pointer-events-none select-none">
        <IconStar className="w-8 h-8" />
      </span>
    </section>
  )
}

function Footer() {
  const id = isIndonesian()
  return (
    <footer className="border-t-2 border-[#D4C9A8] px-5 sm:px-10 md:px-16 py-6 flex items-center justify-between font-caveat text-base text-[#5C4F3D] flex-col sm:flex-row gap-2 text-center sm:text-left">
      <span>{localeText(id, 'made with', 'dibuat dengan')} <IconHeart className="inline w-4 h-4 text-red-400" /> + <IconCoffee className="inline w-4 h-4" /> {localeText(id, 'by', 'oleh')} <strong className="text-[#1E1810]">Andika Bagus Saputro</strong></span>
      <span>© {new Date().getFullYear()} · {localeText(id, 'All rights reserved', 'Hak cipta dilindungi')}</span>
    </footer>
  )
}

export default function App() {
  const id = isIndonesian()

  useEffect(() => {
    document.documentElement.lang = id ? 'id' : 'en'
  }, [id])

  return (
    <div className="relative">
      {/* Notebook sidebar — hidden on mobile */}
      <div className="hidden md:block fixed left-0 top-0 bottom-0 w-[52px] bg-[#FFF8E1] border-r-[3px] border-[#D4C9A8] z-10 pointer-events-none" />
      <div
        className="hidden md:block fixed left-0 top-0 bottom-0 w-[52px] z-11 pointer-events-none"
        style={{
          backgroundImage: 'repeating-radial-gradient(circle at 26px 0, transparent 0, transparent 14px, #8B7D6B 14px, #8B7D6B 16px, transparent 16px, transparent 32px)',
          backgroundSize: '52px 32px',
        }}
      />
      <div
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent 0px, transparent 31px, #D4C9A8 31px, #D4C9A8 32px)',
          backgroundColor: '#FFFCF0',
        }}
      />
      <Nav />
      <main className="md:pl-[68px]">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <div className="md:pl-[68px]">
        <Footer />
      </div>
      <PencilLayer indonesian={id} />
    </div>
  )
}
