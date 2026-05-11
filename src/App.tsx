import { useState, useEffect } from 'react'

const skillGroups = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Styling',
    items: ['Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend & Tools',
    items: ['Node.js', 'Python'],
  },
  {
    category: 'Mapping & GIS',
    items: ['Map Layers', 'Lat/Lng Markers', 'Geospatial Data'],
  },
]

const experience = [
  {
    role: 'IT & Networking Volunteer',
    company: 'Prince Mansour Hospital',
    period: '3 Months',
    description:
      'Volunteered in IT and networking, supporting hospital infrastructure and internal systems.',
  },
  {
    role: 'Application Support',
    company: '2P – Perfect Presentation',
    period: 'November 2023 – March 2024',
    description:
      'Provided technical application support and ensured smooth software operations for clients.',
  },
  {
    role: 'Front-End Developer',
    company: 'WeDo Solutions Arabia',
    period: 'March 2024 – Present',
    description:
      'Developing the CityView platform for the Ministry of Municipalities and Housing (MOMAH) — building dashboards, data visualizations with ECharts, interactive maps with custom layers, and iframe integrations.',
  },
]

const projects = [
  {
    name: 'CityView',
    client: 'Ministry of Municipalities and Housing (MOMAH)',
    company: 'WeDo Solutions Arabia',
    highlights: [
      'Built dashboards and widgets for the CityView platform.',
      'Visualized periodically updated data using ECharts.',
      'Built iframe integrations with sendMessage / receiveMessage to propagate and reflect UI and data changes.',
      'Implemented client-driven requirements for dynamic data representation.',
      'Integrated interactive maps with custom layers and lat/lng-based point markers for municipal spatial data.',
    ],
    tags: ['React', 'TypeScript', 'ECharts', 'iframe postMessage'],
  },
]

const certifications = [
  {
    name: 'Front-End Development Bootcamp',
    issuer: 'Tuwaiq Academy',
    period: '+200 hrs',
  },
  {
    name: 'TypeScript',
    issuer: 'Tuwaiq Academy',
    period: 'July – September 2023 · +30 hrs',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    period: '',
  },
  {
    name: 'Wall Street English – Level 8',
    issuer: 'Wall Street English',
    period: '',
  },
]

const navLinks = ['About', 'Skills', 'Experience', 'Projects', 'Certifications']

function SunIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="mt-4 h-px w-16 bg-linear-to-r from-cyan-500 to-transparent dark:from-cyan-400" />
    </div>
  )
}

function App() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.toLowerCase()), 'contact']
    const observers = ids.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">

      {/* ── Nav ── */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-lg font-bold tracking-tight text-transparent dark:from-cyan-400 dark:to-blue-500">
            MA
          </span>
          <ul className="hidden sm:flex gap-6 text-sm font-medium">
            {navLinks.map((item) => {
              const isActive = activeSection === item.toLowerCase()
              return (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className={`relative transition hover:text-cyan-600 dark:hover:text-cyan-400 ${
                      isActive
                        ? 'text-cyan-600 dark:text-cyan-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-600 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
              aria-label="Toggle theme"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              href="#contact"
              className="rounded-lg border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-100 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-400 dark:hover:bg-cyan-400/20"
            >
              Contact Me
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
        <div className="pointer-events-none absolute -top-40 -right-40 h-175 w-175 rounded-full bg-cyan-500/5 blur-3xl dark:bg-cyan-500/8" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-125 w-125 rounded-full bg-indigo-500/5 blur-3xl dark:bg-indigo-500/8" />

        <div className="relative mx-auto w-full max-w-6xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 dark:border-cyan-400/20 dark:bg-cyan-400/5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-600 dark:bg-cyan-400" />
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">Available for opportunities</p>
          </div>

          <h1 className="text-6xl font-bold leading-tight tracking-tight text-slate-900 sm:text-8xl dark:text-white">
            Mohammed
            <br />
            <span className="bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
              Alotaibi
            </span>
          </h1>

          <p className="mt-6 text-xl font-medium text-slate-600 sm:text-2xl dark:text-slate-400">
            Front-End Developer
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-500">
            I craft fast, clean, and user-focused web experiences. Passionate about turning ideas into
            polished interfaces — and always chasing the next thing worth learning.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-105 hover:opacity-90 dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950"
            >
              Contact Me
            </a>
            <a
              href="https://github.com/MohammedAldhas"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              GitHub ↗
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-12">
            {[
              { number: '2+', label: 'Years Experience' },
              { number: '10+', label: 'Projects Built' },
              { number: '4', label: 'Certifications' },
            ].map(({ number, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{number}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader label="About" title="Who I Am" />
          <div className="grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="leading-8 text-slate-600 dark:text-slate-400">
                I'm a passionate Front-End Developer with a Computer Science background. I enjoy crafting
                clean, performant, and visually appealing user interfaces. Always curious and eager to learn,
                I continuously explore new technologies to sharpen my skills and deliver better experiences.
              </p>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
                Currently working at{' '}
                <span className="font-medium text-cyan-600 dark:text-cyan-400">WeDo Solutions Arabia</span>{' '}
                on the <span className="font-medium text-cyan-600 dark:text-cyan-400">CityView</span> project
                for the Ministry of Municipalities and Housing (MOMAH).
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50">
              {[
                { label: 'Degree', value: 'Computer Science' },
                { label: 'Phone', value: '+966 58 366 1960', href: 'tel:+966583661960' },
                { label: 'Email', value: 'mohammed.aldhas3@gmail.com', href: 'mailto:mohammed.aldhas3@gmail.com' },
                { label: 'LinkedIn', value: 'mohammad-aldhas', href: 'https://www.linkedin.com/in/mohammad-aldhas' },
                { label: 'GitHub', value: 'MohammedAldhas', href: 'https://github.com/MohammedAldhas' },
              ].map(({ label, value, href }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 border-b border-slate-100 py-3 last:border-0 dark:border-slate-800/60"
                >
                  <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600">
                    {label}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-sm text-cyan-600 hover:underline dark:text-cyan-400"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-800 dark:text-slate-300">{value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="bg-slate-100/80 px-6 py-28 dark:bg-slate-900/30">
        <div className="mx-auto max-w-6xl">
          <SectionHeader label="Skills" title="Technologies I Use" />
          <div className="grid gap-5 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader label="Experience" title="Work History" />
          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/30 dark:hover:border-slate-700 dark:hover:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{exp.role}</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">{exp.company}</p>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-500">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="bg-slate-100/80 px-6 py-28 dark:bg-slate-900/30">
        <div className="mx-auto max-w-6xl">
          <SectionHeader label="Projects" title="What I've Built" />
          <div className="space-y-6">
            {projects.map((project, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{project.name}</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">{project.client}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{project.company}</p>
                  </div>
                  <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-400">
                    Professional Project
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {project.highlights.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-400" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section id="certifications" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader label="Certifications" title="Courses & Certificates" />
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-cyan-300/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-cyan-400/30 dark:hover:bg-slate-900"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-sm font-bold text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-400">
                  {String.fromCharCode(65 + i)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{cert.name}</p>
                  <p className="mt-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">{cert.issuer}</p>
                  {cert.period && (
                    <p className="mt-1 text-xs text-slate-400 dark:text-slate-600">{cert.period}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="bg-slate-100/80 px-6 py-28 dark:bg-slate-900/30">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-slate-200 bg-linear-to-b from-slate-50 to-white p-12 text-center dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Contact
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">Let's Build Something</h2>
            <p className="mb-10 text-slate-500">
              I'm always open to new opportunities, collaborations, and interesting projects.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+966583661960"
                className="rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90 dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950"
              >
                Call Me
              </a>
              <a
                href="mailto:mohammed.aldhas3@gmail.com"
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/mohammad-aldhas"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/MohammedAldhas"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 px-6 py-8 text-center dark:border-slate-800/60">
        <p className="text-sm text-slate-400 dark:text-slate-600">
          © 2026 <span className="text-slate-600 dark:text-slate-500">Mohammed Alotaibi</span>. All rights reserved.
        </p>
      </footer>

    </main>
  )
}

export default App
