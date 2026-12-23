type Project = {
  slug: string
  title: string
  data: {
    description?: string
    category: string
    tags?: string[]
    image?: string
    repoUrl?: string
    liveUrl?: string
    videoUrl?: string
  }
}

const profileImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9358040088e7d6cf665ede8abe49e4a8-umz5d11AoGg9MfM84YCLeyBqdSpvhJ.jpg'
const teamImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eb256729f718af8cdce82c6688cb40fa-IoYvgKnh2F0KIq6UPJYmaY7ShsyeBU.jpg'
const texpoImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/texpo_26_day03_%2056-J4OCl4iyRrWF4jHYRTdfBhgpvy74il.jpg'

export function PortfolioSite({ projects }: { projects: Project[] }) {
  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Prince Kamudyariwa home">PK<span>®</span></a>
        <nav className="top-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#texpo">TEXPO</a>
          <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
        <span className="availability"><i /> Open to opportunities</span>
      </header>

      <section className="hero section-grid" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Independent developer · Bulawayo, ZW</div>
          <p className="hero-intro">Hey, I&apos;m Prince —</p>
          <h1>BUILDING<br /><span>USEFUL</span><br />THINGS<span className="hero-period">.</span></h1>
          <div className="hero-bottom">
            <p>Software developer, hardware tinkerer<br />&amp; visual storyteller.</p>
            <a className="pill-link" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-frame">
            <img src={profileImage} alt="Prince Kamudyariwa, software developer and hardware tinkerer" className="hero-portrait" />
            <span className="portrait-sticker">MAKING<br />IT REAL <b>↗</b></span>
          </div>
          <div className="portrait-caption"><span>PRINCE KAMUDYARIWA</span><span>19° 28′ S / 29° 50′ E</span></div>
          <span className="hero-note">currently making<br />the web more useful ↘</span>
        </div>
        <div className="hero-ticker" aria-label="Python, JavaScript, Flask, Raspberry Pi, MongoDB">
          <div>PYTHON <b>✳</b> JAVASCRIPT <b>✳</b> FLASK <b>✳</b> RASPBERRY PI <b>✳</b> MONGODB <b>✳</b> WEB DEVELOPMENT <b>✳</b>&nbsp;</div>
        </div>
      </section>

      <section className="work-section section-grid" id="work">
        <div className="section-heading">
          <div><span className="section-kicker">A FEW THINGS I&apos;VE MADE</span><h2>Selected work<span className="red-dot">.</span></h2></div>
          <span className="section-aside">WEB / AUTOMATION / HARDWARE<br />2024 — 2026</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-${index + 1}`} key={project.slug}>
              <a className="project-image-link" href={project.data.liveUrl || project.data.repoUrl || '#contact'} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>
                {project.data.image ? <img src={project.data.image} alt={`${project.title} project`} className="project-image" /> : <div className="project-image-fallback">{project.title}</div>}
                <span className="project-arrow" aria-hidden="true">↗</span>
                <span className="project-index">0{index + 1} / 0{projects.length}</span>
              </a>
              <div className="project-meta"><span>{project.data.category}</span><span>{project.data.tags?.slice(0, 2).join(' · ')}</span></div>
              <h3>{project.title}</h3>
              <p>{project.data.description}</p>
              <div className="project-links">
                {project.data.liveUrl && <a href={project.data.liveUrl} target="_blank" rel="noreferrer">Visit live website ↗</a>}
                {project.data.repoUrl && <a href={project.data.repoUrl} target="_blank" rel="noreferrer">GitHub repository ↗</a>}
                {project.data.videoUrl && <a href={project.data.videoUrl} target="_blank" rel="noreferrer">Watch the demo ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section-grid" id="about">
        <div className="about-image-wrap">
          <img src={teamImage} alt="Prince with two friends dressed for a formal evening event" className="about-image" />
          <span className="tape tape-one" /><span className="tape tape-two" />
          <span className="image-label">A LITTLE BIT OF ME / 2026</span>
        </div>
        <div className="about-copy">
          <span className="section-kicker">THE PERSON BEHIND THE PIXELS</span>
          <h2>Curious by<br />nature. <span>Builder</span><br />by choice.</h2>
          <p>I&apos;m Prince Kamudyariwa, a Bulawayo-based software developer, hardware tinkerer, and visual storyteller. I build practical web apps, automation tools, and connected systems with Python, Flask, JavaScript, MongoDB, and Raspberry Pi.</p>
          <p>With Cambridge A-Levels in Mathematics, Physics, and Computer Science, plus hands-on freelance and hackathon experience, I like turning real problems—from booking workflows to agricultural sensing—into things people can actually use.</p>
          <div className="about-facts"><span>BASED IN <b>Bulawayo, Zimbabwe</b></span><span>EDUCATION <b>Cambridge A-Levels</b></span><span>FOCUS <b>Web · IoT · Automation</b></span></div>
          <a className="text-link" href="mailto:kamudyariwaprince2@gmail.com">Say hello <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="texpo-section section-grid" id="texpo">
        <div className="texpo-copy">
          <span className="section-kicker">OUT OF THE EDITOR, INTO THE WORLD</span>
          <h2>Ideas are<br />better <span>built<br />together.</span></h2>
          <p>I led my team at TEXPO, sharing a hands-on project and learning from other young builders, mentors, and makers. It was a reminder that the best technology starts with people working on real problems.</p>
          <div className="texpo-tags"><span>TEAM LEAD</span><span>HARDWARE</span><span>TEXPO 2026</span></div>
        </div>
        <div className="texpo-gallery">
          <figure className="texpo-main-photo"><img src={texpoImage} alt="Visitors and exhibitors gathered around a TEXPO student project" /><figcaption>SHOWING THE WORK / TEXPO 2026</figcaption></figure>
          <figure className="texpo-detail-photo"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/texpo_26_day05_%201-s9lpJeDXNHBQVW5J45UcN5fawr1ZcG.jpg" alt="A small solar-powered hardware prototype displayed at the TEXPO booth" /><figcaption>MADE TO BE TESTED</figcaption></figure>
        </div>
      </section>

      <section className="contact-section section-grid" id="contact">
        <div className="contact-top"><span className="section-kicker">HAVE A GOOD ONE IN MIND?</span><span className="contact-coordinates">BULAWAYO, ZIMBABWE · AVAILABLE WORLDWIDE</span></div>
        <h2>LET&apos;S MAKE<br /><span>SOMETHING</span><br />MATTER<span className="red-dot">.</span></h2>
        <div className="contact-bottom">
          <a className="email-link" href="mailto:kamudyariwaprince2@gmail.com">kamudyariwaprince2@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="contact-links">
            <a href="https://github.com/account" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/prince-tadiwa-17a04b360/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://wa.me/263789580265" target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a href="tel:+263789580265">Call me ↗</a>
          </div>
        </div>
        <footer className="site-footer"><a className="wordmark" href="#home">PK<span>®</span></a><span>DESIGNED &amp; BUILT WITH INTENTION</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 PRINCE KAMUDYARIWA</span></footer>
      </section>
    </main>
  )
}
