import Image from "next/image"
import {
  ArrowDownToLine,
  ArrowRight,
  Code2,
  Database,
  MapPin,
  Rocket,
  Server,
  Wrench,
  Lightbulb,
  ExternalLink,
} from "lucide-react"

// ✏️ Replace each `url` below with the real live link of your project.
const liveProjects = [
  {
    title: "Nord Engineers",
    description: "A live website delivered for one of my freelance clients.",
    url: "https://www.nord-engineers.com/",
  },
  {
    title: "HMG Hospital",
    description: "A live website delivered for one of my freelance clients.",
    url: "https://hmg-hospital.in/",
  },
   {
    title: "P.E.S Engineering College",
    description: "A live website delivered for one of my freelance clients.",
    url: "https://pescoe.ac.in/",
  },
   {
    title: "P.E.S College of Physical Education",
    description: "A live website delivered for one of my freelance clients.",
    url: "https://pesphyeducollege.co.in/",
  },
  {
    title: "NorthStar Career- CareerLense AOI",
    description: "Career Assistance Platform with Aptitude-Oriented Intelligence",
    url: "https://northstarcareer.in/",
  },
]

const projects = [
  {
    title: "Hospital Management System",
    subtitle: "Zainab Brain Clinic",
    description: "Custom UI components, report charts and prescription history.",
    tags: ["C#", ".NET", "Windows Forms"],
    theme: "hospital",
    visual: <div className="hospital-ui"><div className="mock-sidebar"><i /><i /><i /><i /></div><div className="mock-content"><div className="mock-topline" /><div className="mock-stats"><b /><b /><b /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div>,
  },
  {
    title: "B Mart",
    subtitle: "Grocery Distribution Platform",
    description: "OTP sign-in, stock tracking and role-based access.",
    tags: ["Laravel", "MySQL", "Livewire"],
    theme: "market",
    visual: <div className="market-ui"><div><strong>B Mart</strong><span>Groceries, delivered.</span><b className="market-button" /></div><div className="produce" aria-hidden="true"><i /><i /><i /></div></div>,
  },
  {
    title: "Campus Study Assistant",
    subtitle: "AI-powered learning tool",
    description: "Syllabus & past papers with question generation.",
    tags: ["Python", "LangChain", "Streamlit"],
    theme: "study",
    visual: <div className="study-ui"><div className="study-nav"><i /><i /><i /></div><div className="study-main"><b /><b /><b /><span /></div><div className="study-orbit">✦</div></div>,
  },
  {
    title: "Water Supply Management",
    subtitle: "Academic Project",
    description: "Tanker management & geo-tagged leak reports.",
    tags: ["AI", "Geo-tagging", "Ollama"],
    theme: "water",
    visual: <div className="map-ui"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><i className="pin pin-one" /><i className="pin pin-two" /><i className="pin pin-three" /><div className="map-card"><b>Water report</b><span>Leak detected</span></div></div>,
  },
]

const skills = [
  { title: "Frontend", text: <>JavaScript, TypeScript,<br />React.js, Next.js,<br />HTML & CSS</>, Icon: Code2 },
  { title: "Backend", text: <>Node.js, Laravel, PHP,<br />C# / .NET, REST APIs</>, Icon: Server },
  { title: "Databases", text: <>MySQL, MongoDB,<br />Database Design</>, Icon: Database },
  { title: "Tools", text: <>Git / GitHub, Unit Testing,<br />Debugging, Documentation</>, Icon: Wrench },
]

function SocialLinks() {
  return <div className="social-links">
    <a href="https://github.com" aria-label="GitHub">
    <span className="social-mark github-mark">GH</span></a>
    <a href="https://linkedin.com" aria-label="LinkedIn">
    <span className="social-mark linkedin-mark">in</span></a>
    </div>
}

function SectionEyebrow({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span>{number} / {children}</span><i />
    </div>
  )
}

export function PortfolioPage() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Anabiya Siddiqui home">anabiya<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a><a href="#skills">Skills</a>
            <a href="#live-projects">Live</a><a href="#projects">Projects</a><a href="#experience">Experience</a>
            <a href="#contact">Contact</a></nav>
          <a className="resume-button" href="/anabiya-siddiqui-resume.txt" download>Download Resume <ArrowDownToLine size={16} /></a>
        </div>
      </header>

      <div className="page-shell" id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability"><span /> Open to full stack opportunities</div>
            <h1 id="hero-title">Hi, I&rsquo;m<br /><em>Anabiya Siddiqui.</em></h1>
            <h2>Full Stack Developer</h2>
            <p>I build practical digital experiences, from intuitive<br className="desktop-break" /> user interfaces to robust backend systems.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore My Projects <ArrowRight size={17} /></a><a className="button button-outline" href="#contact">Get in Touch</a></div>
            <div className="social-row"><a href="https://github.com"><span className="social-mark github-mark">GH</span>GitHub</a><a href="https://linkedin.com"><span className="social-mark linkedin-mark">in</span>LinkedIn</a><span><MapPin />Maharashtra, India</span></div>
          </div>
          <div className="hero-art"><div className="art-wash" /><Image src="/portfolio-hero.png" alt="A laptop displaying code beside a potted plant" width={1080} height={720} priority /><div className="sparkle">╱<br />╱╱</div></div>
        </section>

        <section className="about-section section-grid" id="about">
          <div className="section-intro"><SectionEyebrow number="01">About me</SectionEyebrow><h2>A little about<br /><em>my journey.</em></h2><p>I&apos;A recent Graduate of B.Tech in Information Technology with hands-on freelance development experience since 2022. I&apos;ve worked on projects across healthcare, education and NGOs, with a keen interest in healthcare technology.</p></div>
          <div className="approach-card"><Lightbulb aria-hidden="true" /><div><h3>My Approach</h3><p>Understand the problem.<br />Design a useful solution.<br />Build, test and improve it.</p></div></div>
        </section>

        <section className="skills-section" id="skills">
          <SectionEyebrow number="02">Skills</SectionEyebrow><h2>Technologies I <em>work with.</em></h2><p className="section-subtitle">A practical toolkit across the full development lifecycle.</p>
          <div className="skills-grid">{skills.map(({ title, text, Icon }) => <article className="skill-card" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="live-section" id="live-projects">
          <SectionEyebrow number="03">Live projects</SectionEyebrow><h2>Key projects, <em>live on the web.</em></h2><p className="section-subtitle">Visit the real, running versions of my work.</p>
          <div className="live-grid">{liveProjects.map((project) => <a className="live-card" key={project.title} href={project.url} target="_blank" rel="noopener noreferrer"><div><h3>{project.title}</h3><p>{project.description}</p><span className="live-url">{project.url.replace(/^https?:\/\//, "")}</span></div><ExternalLink aria-hidden="true" /></a>)}</div>
        </section>

        <section className="projects-section" id="projects">
          <div className="projects-heading"><div><SectionEyebrow number="04">Projects</SectionEyebrow><h2>Projects with a <em>purpose.</em></h2></div><a className="view-all" href="https://github.com">View All Projects <ArrowRight /></a></div>
          <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.title}><div className={`project-visual ${project.theme}`} aria-hidden="true">{project.visual}</div><div className="project-info"><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><div className="project-footer"><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="https://github.com" aria-label={`View ${project.title} on GitHub`}><ArrowRight /></a></div></div></article>)}</div>
        </section>

        <section className="experience-section" id="experience">
          <div className="experience-intro"><SectionEyebrow number="05">Experience &amp; education</SectionEyebrow><h2>The journey<br /><em>so far.</em></h2><p>Learning, building and growing<br />with every project.</p></div>
          <div className="timeline"><article><span className="timeline-dot" /><div><strong>2022 – Present</strong><h3>Freelance Full-Stack Developer</h3><p>Delivered websites and web applications for 5+ clients across healthcare, education, engineering and NGOs.</p></div></article><article><span className="timeline-dot" /><div><strong>2023 – 2027 (Expected)</strong><h3>B.Tech in Information Technology – IICT, MGM University</h3></div></article><article><span className="timeline-dot" /><div><strong>2020 – 2023</strong><h3>Diploma in Computer Science Engineering – P.E.S Polytechnic (78%)</h3></div></article></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-banner">
            <Rocket aria-hidden="true" />
            <div className="contact-copy">
              <h2>Have an interesting project in mind?</h2>
              <p>Let&apos;s build something together.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:hello@anabiya.dev">Send me an Email <ArrowRight /></a>
              <span className="contact-divider" aria-hidden="true" />
              <SocialLinks />
            </div>
          </div>
        </section>
      </div>
      <footer className="site-footer"><span>© 2026 Anabiya Siddiqui</span><span>Designed with <b>♥</b> for developers</span></footer>
    </main>
  )
}
