import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'

type Project = {
  name: string
  eyebrow: string
  year: string
  summary: string
  stack: string[]
  impact: string
  challenge: string
  decisions: string[]
  links?: { label: string; href: string }[]
}

const projects: Project[] = [
  {
    name: 'Penghu Beach Counter',
    eyebrow: 'Real-time systems · Computer vision · Infrastructure',
    year: '2025',
    summary:
      'A live visitor-counting system built during my software development internship to support environmental monitoring in Penghu, Taiwan.',
    stack: ['Python', 'Docker', 'RTSP', 'MediaMTX', 'YOLOv8', 'ByteTrack', 'MQTT', 'pytest'],
    impact:
      'Deployed into real use for live environmental tracking, replacing a more manual workflow and saving the team substantial time.',
    challenge:
      'The hardest part was reliable person-level counting in real-world footage. Lighting changes, environmental conditions, occlusion, and tracking ambiguity caused early false counts and identity confusion.',
    decisions: [
      'Used RTSP through a Dockerized MediaMTX gateway to keep the video-ingestion path explicit and reproducible.',
      'Iterated on stateful tracking and counting logic instead of treating detections as isolated frames.',
      'Added MQTT publishing for downstream integration and pytest coverage around core counting behavior.',
      'Repeatedly tested against difficult footage until the system behaved reliably enough for live use.',
    ],
    links: [{ label: 'GitHub profile', href: 'https://github.com/bellascode' }],
  },
  {
    name: 'Student Society Platform',
    eyebrow: 'Full-stack · Product engineering · Team project',
    year: '2025',
    summary:
      'A team-built platform for student societies to manage memberships, events, news, permissions, payments, and administrative workflows.',
    stack: ['Python', 'Django', 'SQLite', 'Bootstrap', 'Stripe', 'Render', 'Git'],
    impact:
      'Took the project from planning through implementation and deployment, with students using the finished platform.',
    challenge:
      'The most interesting part was turning a broad idea into a coherent product while coordinating ownership across a team and keeping backend rules, frontend behavior, and deployment constraints aligned.',
    decisions: [
      'Worked across backend and frontend features rather than treating the interface and data model as separate problems.',
      'Implemented role-based permissions and administrative flows to reflect how societies actually operate.',
      'Contributed to Stripe integration, test fixes, pull-request merges, and Render deployment.',
      'Used frequent communication and incremental planning to keep parallel team work compatible.',
    ],
    links: [{ label: 'GitHub profile', href: 'https://github.com/bellascode' }],
  },
  {
    name: 'Mini SIEM Security Dashboard',
    eyebrow: 'Backend · Security · Event processing',
    year: '2026',
    summary:
      'A Python/Flask security-monitoring pipeline that parses Linux SSH and Apache/Nginx logs, normalizes events, and surfaces real-time alerts.',
    stack: ['Python', 'Flask', 'SQLite', 'Linux', 'HTML/CSS'],
    impact:
      'Created a compact end-to-end monitoring workflow: ingestion, normalization, detection, persistence, and investigation UI.',
    challenge:
      'The core design problem was turning very different raw log formats into a consistent event model that could support simple, explainable detections.',
    decisions: [
      'Normalized SSH and web-server records into a common SQLite-backed event structure.',
      'Implemented four rule-based detections, including brute force, username enumeration, successful login after repeated failures, and suspicious scanning.',
      'Kept the detection logic transparent and easy to inspect rather than hiding it behind a complex scoring model.',
      'Built an auto-refreshing Flask interface to make alerts easy to review.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/bellascode/mini-siem-security-dashboard' }],
  },
  {
    name: 'Network Traffic Monitor',
    eyebrow: 'Networking · CLI tooling · Structured data',
    year: '2026',
    summary:
      'A Scapy-based CLI for capturing and analyzing live IPv4/IPv6 traffic with configurable filtering and structured output.',
    stack: ['Python', 'Scapy', 'IPv4/IPv6', 'BPF', 'CIDR', 'CSV', 'JSONL'],
    impact:
      'Built a reusable workflow for moving from raw packets to filterable, structured protocol and endpoint data.',
    challenge:
      'The main challenge was making packet capture useful rather than noisy: filtering, field extraction, and output structure had to work together.',
    decisions: [
      'Supported BPF and CIDR filtering so captures could be narrowed before analysis.',
      'Exported to CSV and JSONL to make the data easy to inspect manually or process programmatically.',
      'Handled both IPv4 and IPv6 traffic and preserved protocol/endpoint metadata.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/bellascode/network-traffic-monitor' }],
  },
]

const experience = [
  {
    role: 'Software Development Intern',
    company: 'One Work',
    location: 'Taipei, Taiwan',
    dates: 'Aug 2025 — Sep 2025',
    text: 'Built a real-time Python/YOLOv8 system around RTSP video, a Dockerized MediaMTX gateway, ByteTrack tracking, MQTT event publishing, and pytest coverage. Focused on reliability under difficult real-world conditions and shipped a system that moved into live use.',
  },
  {
    role: 'Research Analyst Intern',
    company: 'Sagil Capital LLP',
    location: 'London, United Kingdom',
    dates: 'Jun 2025 — Jul 2025',
    text: 'Applied quantitative analysis to high-frequency gold-sector data and global sugar and energy inventory datasets to identify leading indicators and support commodity and equity research.',
  },
]

const education = [
  {
    school: 'Carnegie Mellon University',
    detail: 'Master of Science in Information Security',
    dates: 'Expected Dec 2027',
    location: 'Pittsburgh, PA',
  },
  {
    school: "King's College London",
    detail: 'Bachelor of Science in Computer Science — First-Class Honours',
    dates: 'Jul 2026',
    location: 'London, United Kingdom',
  },
]

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [openProject, setOpenProject] = useState<string | null>('Penghu Beach Counter')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const navItems = useMemo(
    () => [
      ['Work', '#work'],
      ['Experience', '#experience'],
      ['Research', '#research'],
      ['Education', '#education'],
    ],
    [],
  )

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Back to top">
          IL<span className="brand-dot">.</span>
        </a>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a href="mailto:ilandgrebe01@gmail.com" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-kicker">Software engineering · Systems · Security</div>
          <h1>
            I build practical software <span>for real-world problems.</span>
          </h1>
          <p className="hero-copy">
            I’m Isabella Landgrebe, an Information Security master’s student at Carnegie Mellon and a First-Class Computer Science graduate from King’s College London. I like taking ambiguous technical problems from first design decisions through implementation, testing, and real-world use.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              See selected work <ArrowUpRight size={17} />
            </a>
            <a className="button secondary" href="https://github.com/bellascode" target="_blank" rel="noreferrer">
              GitHub <ExternalLink size={17} />
            </a>
          </div>
          <div className="hero-meta" aria-label="Quick facts">
            <div><span>Based in</span><strong>Pittsburgh, PA</strong></div>
            <div><span>Currently</span><strong>M.S. Information Security @ CMU</strong></div>
            <div><span>Interested in</span><strong>Software, systems, security, AI infrastructure</strong></div>
          </div>
        </section>

        <section className="section-pad section" id="work">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Selected work</div>
              <h2>Selected projects.</h2>
            </div>
            <p>Each project includes the part I owned, the hard bit, and the decisions behind the implementation.</p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => {
              const isOpen = openProject === project.name
              return (
                <article className={`project ${isOpen ? 'project-open' : ''}`} key={project.name}>
                  <button
                    type="button"
                    className="project-summary"
                    aria-expanded={isOpen}
                    onClick={() => setOpenProject(isOpen ? null : project.name)}
                  >
                    <span className="project-index">0{index + 1}</span>
                    <span className="project-main">
                      <span className="project-eyebrow">{project.eyebrow}</span>
                      <span className="project-name">{project.name}</span>
                      <span className="project-short">{project.summary}</span>
                    </span>
                    <span className="project-year">{project.year}</span>
                    <ChevronDown className="chevron" size={22} />
                  </button>

                  {isOpen && (
                    <div className="project-detail">
                      <div className="project-detail-grid">
                        <div>
                          <div className="detail-label">Impact</div>
                          <p>{project.impact}</p>
                        </div>
                        <div>
                          <div className="detail-label">Hardest problem</div>
                          <p>{project.challenge}</p>
                        </div>
                      </div>
                      <div className="decision-block">
                        <div className="detail-label">What I decided / built</div>
                        <ul>
                          {project.decisions.map((decision) => (
                            <li key={decision}><Check size={16} /> <span>{decision}</span></li>
                          ))}
                        </ul>
                      </div>
                      <div className="project-footer">
                        <div className="tags" aria-label={`${project.name} technologies`}>
                          {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                        <div className="project-links">
                          {project.links?.map((link) => (
                            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                              {link.label} <ExternalLink size={14} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <section className="section-pad section split-section" id="experience">
          <div className="sticky-title">
            <div className="eyebrow">Experience</div>
            <h2>Software engineering experience.</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={`${item.company}-${item.role}`}>
                <div className="timeline-topline">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="company">{item.company} · {item.location}</p>
                  </div>
                  <span>{item.dates}</span>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad section research" id="research">
          <div className="eyebrow">Research</div>
          <div className="research-grid">
            <div>
              <h2>Cross-Lingual LLM Safety</h2>
              <p className="research-subtitle">Undergraduate dissertation · King’s College London</p>
            </div>
            <div className="research-copy">
              <p>
                I studied how safety behavior changes across languages and under adaptation, building Python and Transformers pipelines to evaluate 5,040 responses across four open-source models and six languages.
              </p>
              <p>
                The work compared refusal, following, and harmful-response behavior across multilingual prompts. I also fine-tuned Mistral with LoRA; harmful responses decreased from 34.0% to 28.3%, while refusals increased from 33.6% to 47.1%.
              </p>
              <div className="research-stats">
                <div><strong>5,040</strong><span>responses analyzed</span></div>
                <div><strong>4</strong><span>open-source LLMs</span></div>
                <div><strong>6</strong><span>languages</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad section split-section" id="education">
          <div className="sticky-title">
            <div className="eyebrow">Education</div>
            <h2>Computer science foundations, now focused on security.</h2>
          </div>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.school}>
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.detail}</p>
                  <span>{item.location}</span>
                </div>
                <strong>{item.dates}</strong>
              </article>
            ))}
            <div className="coursework">
              <div className="detail-label">Selected coursework</div>
              <p>Operating Systems · Data Structures & Algorithms · Computer Networks · Security Engineering · Cryptography · Compilers & Formal Languages · Machine Learning</p>
            </div>
          </div>
        </section>

        <section className="section-pad section contact" id="contact">
          <div>
            <div className="eyebrow">Contact</div>
            <h2>Connect.</h2>
            <p>I’m looking for internship opportunities where I can own meaningful technical work and learn quickly from strong engineers.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:ilandgrebe01@gmail.com"><Mail size={18} /> Email</a>
            <a href="https://github.com/bellascode" target="_blank" rel="noreferrer"><ExternalLink size={18} /> GitHub</a>
            <a href="https://www.linkedin.com/in/isabellalandgrebe" target="_blank" rel="noreferrer"><ExternalLink size={18} /> LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="footer section-pad">
        <span>© 2026 Isabella Landgrebe</span>
        <span>Built with React + TypeScript.</span>
      </footer>
    </div>
  )
}

export default App
