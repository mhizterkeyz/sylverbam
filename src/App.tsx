import { useEffect, useState } from 'react'
import { company, nav, reasons, services, toTel } from './content'
import { Icon, type IconName } from './icons'

const YEAR = new Date().getFullYear()

const serviceIcons: Record<string, IconName> = {
  cost: 'calculator',
  boq: 'clipboard',
  contract: 'handshake',
  survey: 'compass',
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <CallToAction />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.08em] ${dark ? 'text-brand-200' : 'text-brand-600'}`}
    >
      {children}
    </p>
  )
}

const SECTION_IDS = ['home', 'about', 'services', 'contact']

/** Id of the section currently under the header (the last one whose top has passed 40% of the viewport). */
function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0])
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive(SECTION_IDS[SECTION_IDS.length - 1])
      const line = window.innerHeight * 0.4
      let current = SECTION_IDS[0]
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const isActive = (href: string) => href === `#${active}`
  return (
    <header className="sticky top-0 z-40 pt-4">
      <Container>
        <div className="glass shadow-soft flex items-center justify-between gap-4 rounded-2xl py-2 pr-2 pl-4">
          <a href="#home" className="shrink-0" aria-label={`${company.short} home`}>
            <img src="/logo.png" alt={company.name} width={360} height={196} className="h-11 w-auto mix-blend-multiply" />
          </a>

          <nav className="hidden items-center gap-1 rounded-full bg-brand-900/[0.06] p-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'true' : undefined}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-[background-color,color,box-shadow] duration-200 ${
                  isActive(item.href)
                    ? 'shadow-soft bg-white text-ink'
                    : 'text-ink-muted hover:bg-white/60 hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            aria-current={isActive('#contact') ? 'true' : undefined}
            className={`hidden rounded-full bg-brand-800 px-6 py-2.5 text-sm font-semibold text-white transition-[background-color,box-shadow] hover:bg-brand-900 md:inline-flex ${
              isActive('#contact') ? 'ring-2 ring-brand-400 ring-offset-2 ring-offset-white' : ''
            }`}
          >
            Contact us
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-xl text-ink md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>

        {open && (
          <nav className="glass shadow-soft mt-2 grid gap-1 rounded-2xl p-2 md:hidden">
            {[...nav, { label: 'Contact us', href: '#contact' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? 'true' : undefined}
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  isActive(item.href) ? 'bg-brand-100 text-brand-800' : 'text-ink hover:bg-brand-900/[0.06]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </Container>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[36rem] bg-[radial-gradient(60%_50%_at_50%_0%_in_oklch,var(--color-brand-100),transparent)]"
      />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>Quantity Surveyors · Geo-Surveyors</Eyebrow>
          <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-[-0.022em] sm:text-5xl">
            Precise measurement. <span className="text-brand-600">Honest costs.</span> Projects that{' '}
            <span className="text-brand-600">stay on budget.</span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-muted">
            {company.short} provides quantity surveying, cost management and land survey services for public bodies,
            developers and private clients — with the accuracy and transparency every project deserves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-brand-800 py-3 pr-5 pl-6 text-sm font-semibold text-white transition-colors hover:bg-brand-900"
            >
              Explore our services
              <Icon name="arrow" className="size-4" />
            </a>
            <a
              href={toTel(company.phones[0])}
              className="ring-hair inline-flex items-center gap-2 rounded-full bg-white py-3 pr-6 pl-5 text-sm font-semibold text-ink transition-colors hover:bg-brand-50"
            >
              <Icon name="phone" className="size-4 text-brand-600" />
              Call {company.phones[0]}
            </a>
          </div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  )
}

/** Drawing sheet composed in code: survey grid, site plan and a BoQ extract. */
function HeroVisual() {
  const rows = [
    ['A1', 'Excavation to foundations', '86', 'm³'],
    ['A2', 'Concrete 1:2:4 in footings', '42', 'm³'],
    ['B1', '225mm sandcrete blockwork', '640', 'm²'],
    ['C3', 'Reinforcement, Y12 bars', '3.8', 't'],
  ]
  return (
    <div className="relative">
      <div className="shadow-soft relative aspect-[5/4] overflow-hidden rounded-3xl bg-brand-900">
        <svg viewBox="0 0 500 400" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="oklch(1 0 0 / 0.06)" />
            </pattern>
          </defs>
          <rect width="500" height="400" fill="url(#grid)" />
          {/* contour lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M-20 ${300 - i * 34} C 120 ${250 - i * 40}, 220 ${340 - i * 30}, 520 ${230 - i * 38}`}
              fill="none"
              stroke="oklch(0.68 0.13 152 / 0.25)"
              strokeWidth="1.25"
            />
          ))}
          {/* site plan */}
          <g fill="none" stroke="oklch(0.94 0.04 158 / 0.9)" strokeWidth="1.5">
            <path d="M150 110 H350 V290 H150 Z" />
            <path d="M150 190 H260 V290 M260 110 V160 H350" strokeDasharray="0" />
            <path d="M200 290 v-18 a18 18 0 0 1 18 18" strokeWidth="1" />
          </g>
          <g stroke="oklch(0.87 0.07 156 / 0.7)" strokeWidth="1" fill="oklch(0.87 0.07 156 / 0.7)">
            <path d="M150 86 H350 M150 80 v12 M350 80 v12" />
            <path d="M374 110 V290 M368 110 h12 M368 290 h12" />
            <text x="250" y="78" textAnchor="middle" stroke="none" fontSize="11" fontFamily="inherit">
              20.00 m
            </text>
            <text
              x="390"
              y="204"
              textAnchor="middle"
              stroke="none"
              fontSize="11"
              fontFamily="inherit"
              transform="rotate(90 390 204)"
            >
              18.00 m
            </text>
          </g>
          {/* survey beacons */}
          {[
            [150, 110],
            [350, 110],
            [350, 290],
            [150, 290],
          ].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="7" fill="none" stroke="oklch(0.68 0.13 152)" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="2" fill="oklch(0.68 0.13 152)" />
            </g>
          ))}
        </svg>

        <span className="glass absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full py-1.5 pr-3 pl-2 text-xs font-semibold text-brand-800">
          <Icon name="compass" className="size-4" /> Site survey
        </span>
        <span className="glass absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-full py-1.5 pr-3 pl-2 text-xs font-semibold text-brand-800">
          <Icon name="calculator" className="size-4" /> Cost plan
        </span>
      </div>

      <div className="shadow-soft absolute -bottom-10 left-4 w-[min(22rem,calc(100%-2rem))] rounded-2xl bg-white p-4 sm:-left-8">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">Bill of Quantities</p>
          <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700">Extract</span>
        </div>
        <table className="mt-3 w-full table-fixed text-[13px] tabular-nums">
          <tbody>
            {rows.map(([code, desc, qty, unit]) => (
              <tr key={code} className="border-t border-brand-900/[0.06] first:border-t-0">
                <td className="w-8 py-1.5 pr-2 font-semibold text-brand-600">{code}</td>
                <td className="truncate py-1.5 pr-2 text-ink">{desc}</td>
                <td className="w-10 py-1.5 text-right font-medium">{qty}</td>
                <td className="w-8 py-1.5 pl-1.5 text-ink-muted">{unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="pt-16 pb-10">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-900 p-8 text-white sm:p-12">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side_in_oklch,var(--color-brand-600),transparent)] opacity-60"
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <Eyebrow dark>About us</Eyebrow>
              <h2 className="mt-3 text-3xl leading-[1.15] font-bold tracking-[-0.01em] sm:text-4xl">
                Committed to every measurement, accountable for every naira.
              </h2>
            </div>
            <div className="space-y-4 leading-relaxed text-brand-100/85">
              <p>
                {company.name} is a registered surveying firm ({company.rc}) serving clients across Nasarawa State, the
                FCT and beyond. We help owners, government agencies and developers plan, procure and deliver
                construction projects with confidence.
              </p>
              <p>
                From early cost advice and Bills of Quantities to land surveys and final accounts, our team brings
                technical precision, transparency and strict respect for deadlines to every engagement.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Services() {
  const [openId, setOpenId] = useState(services[0].id)
  return (
    <section id="services" className="py-16">
      <Container>
        <Eyebrow>Our services</Eyebrow>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.01em] sm:text-4xl">Where we deliver accuracy and value</h2>

        <div className="mt-10">
          {services.map((s) => {
            const open = s.id === openId
            return (
              <div key={s.id} className="border-b border-brand-900/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? '' : s.id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-lg transition-colors ${
                      open ? 'bg-brand-700 text-white' : 'bg-brand-100 text-brand-700'
                    }`}
                  >
                    <Icon name={serviceIcons[s.id]} className="size-[18px]" />
                  </span>
                  <span className="flex-1 text-lg font-semibold">{s.title}</span>
                  <Icon
                    name="chevron"
                    className={`size-5 text-ink-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mb-6 grid gap-6 rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-900/[0.06] sm:grid-cols-[1.3fr_1fr] sm:p-8">
                      <p className="max-w-[60ch] leading-relaxed text-ink-muted">{s.summary}</p>
                      <ul className="space-y-2.5">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-center gap-2.5 text-sm font-medium">
                            <Icon name="check" className="size-4 shrink-0 text-brand-600" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="py-10">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-900 px-8 py-12 sm:px-12">
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="absolute top-1/2 -right-16 -z-10 size-[26rem] -translate-y-1/2 text-brand-600/40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          >
            <circle cx="100" cy="100" r="90" />
            <ellipse cx="100" cy="100" rx="45" ry="90" />
            <ellipse cx="100" cy="100" rx="75" ry="90" />
            <path d="M100 10v180M10 100h180" />
            <ellipse cx="100" cy="100" rx="90" ry="35" />
            <ellipse cx="100" cy="100" rx="90" ry="65" />
          </svg>
          <div className="max-w-xl">
            <h2 className="text-3xl leading-[1.15] font-bold tracking-[-0.01em] text-white sm:text-4xl">
              A trusted partner for projects that transform communities.
            </h2>
            <p className="mt-4 text-brand-100/80">
              Tell us about your project and we’ll get back to you with how we can help.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-400 py-3 pr-5 pl-6 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-200"
            >
              Get in touch
              <Icon name="arrow" className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="py-16">
      <Container>
        <Eyebrow>Why choose us</Eyebrow>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.01em] sm:text-4xl">Built on precision and trust</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r} className="ring-hair flex items-center gap-4 rounded-2xl bg-white p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-sm font-bold text-brand-700 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-medium">{r}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Contact() {
  const items: { icon: IconName; label: string; body: React.ReactNode }[] = [
    {
      icon: 'pin',
      label: 'Office',
      body: company.address.map((l) => <span key={l} className="block">{l}</span>),
    },
    {
      icon: 'mail',
      label: 'Email',
      body: (
        <a href={`mailto:${company.email}`} className="break-all hover:text-brand-700">
          {company.email}
        </a>
      ),
    },
    {
      icon: 'phone',
      label: 'Phone',
      body: company.phones.map((p) => (
        <a key={p} href={toTel(p)} className="block tabular-nums hover:text-brand-700">
          {p}
        </a>
      )),
    },
  ]
  return (
    <section id="contact" className="py-16">
      <Container>
        <div className="shadow-soft grid gap-10 rounded-3xl bg-white p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.01em] sm:text-4xl">Let’s talk about your project</h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-ink-muted">
              Call, email or visit our office. We respond to every enquiry promptly.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {items.map((it) => (
              <li key={it.label} className="flex gap-4 sm:flex-col lg:flex-row xl:flex-col">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-800 text-white">
                  <Icon name={it.icon} className="size-5" />
                </span>
                <div className="text-sm leading-relaxed">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">{it.label}</p>
                  <div className="mt-1 font-medium">{it.body}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-brand-900/[0.08] py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-ink-muted sm:flex-row">
        <img src="/logo.png" alt={company.name} width={360} height={196} className="h-10 w-auto mix-blend-multiply" />
        <p className="tabular-nums">
          © {YEAR} {company.name} · {company.rc}
        </p>
      </Container>
    </footer>
  )
}
