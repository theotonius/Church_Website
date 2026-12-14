import './style.css'
import { events, services } from './content.js'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="/" aria-label="Pobitro Bani home">
      <span class="brand-mark" aria-hidden="true">PB</span>
      <span><strong>POBITRO BANI</strong><small>SACRED COMMUNITY</small></span>
    </a>
    <button class="menu-button" aria-expanded="false" aria-controls="main-navigation" aria-label="Open menu"><span></span><span></span></button>
    <nav class="nav-links" id="main-navigation" aria-label="Main navigation">
      <div class="nav-dropdown">
        <button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="about-submenu">
          About <span class="dropdown-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="nav-submenu" id="about-submenu">
          <a href="/mission-vision.html">Mission &amp; Vision</a>
          <a href="/team.html">Team</a>
          <a href="/partner.html">Partner</a>
        </div>
      </div>
      <div class="nav-dropdown service-dropdown">
        <button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="service-submenu">
          Service <span class="dropdown-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="nav-submenu" id="service-submenu">
          <a href="/program.html#programs">Program</a>
          <a href="/#events">Upcoming Events</a>
        </div>
      </div>
      <a href="#sermons">Sermons</a>
      <a href="#visit">Visit</a>
      <a class="nav-cta" href="#contact">Plan a visit</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero-section">
      <canvas class="divine-particles" aria-hidden="true"></canvas>
      <div class="hero-shade"></div>
      <div class="celestial-orb" aria-hidden="true"></div>
      <div class="hero-ornament hero-ornament-left" aria-hidden="true">✦</div>
      <div class="hero-ornament hero-ornament-right" aria-hidden="true">✦</div>
      <div class="divine-beams" aria-hidden="true"></div>
      <div class="divine-stars" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="divine-dove" aria-hidden="true">♢</div>
      <div class="hero-content">
        <p class="eyebrow">Sacred Word · Est. 2026</p>
        <p class="hero-script">A Holy Gathering</p>
        <h1 aria-label="Pobitro Bani">
          <span class="title-word" aria-hidden="true"><span class="title-letter" style="--i:0">P</span><span class="title-letter" style="--i:1">o</span><span class="title-letter" style="--i:2">b</span><span class="title-letter" style="--i:3">i</span><span class="title-letter" style="--i:4">t</span><span class="title-letter" style="--i:5">r</span><span class="title-letter" style="--i:6">o</span></span>
          <span class="title-space" aria-hidden="true"> </span>
          <em class="title-word title-word-gold" aria-hidden="true"><span class="title-letter" style="--i:7">B</span><span class="title-letter" style="--i:8">a</span><span class="title-letter" style="--i:9">n</span><span class="title-letter" style="--i:10">i</span></em>
        </h1>
        <p class="hero-copy">A place of grace, quiet reflection, and worship for every soul.</p>
        <p class="divine-verse">“Let your light shine before others” <span>— Matthew 5:16</span></p>
        <div class="hero-actions">
          <a class="button button-light" href="#visit">Join Sunday Mass</a>
          <a class="text-link" href="#sermons">Discover the word <span>→</span></a>
        </div>
      </div>
      <div class="jesus-particle-halo" aria-label="Jesus divine light">
        <span class="jesus-halo-cross" aria-hidden="true">✝</span>
        <small aria-hidden="true">JESUS</small>
      </div>
    </section>

    <section class="welcome-strip" id="visit">
      <div class="welcome-intro">
        <p class="eyebrow dark">Worship with us</p>
        <h2>Sundays at Pobitro Bani</h2>
      </div>
      <div class="service-times">
        ${services.map(service => `
          <article>
            <span>${service.day}</span>
            <strong>${service.time}</strong>
            <small>${service.type}</small>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="about-section" id="about">
      <div class="about-image" role="img" aria-label="Community gathered together"></div>
      <div class="about-content">
        <p class="eyebrow dark">Our story</p>
        <h2>Belong before you believe.</h2>
        <p>We believe church should be a place where every person can take their next step—whether you're exploring faith for the first time or have followed Jesus for years.</p>
        <p>Here, you’ll find honest conversations, thoughtful teaching, and friends ready to walk alongside you.</p>
        <a class="text-link dark-link" href="#contact">Discover our story <span>→</span></a>
      </div>
    </section>

    <section class="sermon-section" id="sermons">
      <div>
        <p class="eyebrow">Latest message</p>
        <h2>The Way of Peace</h2>
        <p class="sermon-meta">Pastor Daniel Reed · December 6, 2026</p>
      </div>
      <button class="play-button" aria-label="Play latest sermon"><span>▶</span></button>
      <a class="button button-outline" href="#">View all sermons</a>
    </section>

    <section class="events-section" id="events">
      <div class="section-heading">
        <div>
          <p class="eyebrow dark">Community life</p>
          <h2>Upcoming events</h2>
        </div>
        <a class="text-link dark-link" href="#">View calendar <span>→</span></a>
      </div>
      <div class="event-grid">
        ${events.map(event => `
          <article class="event-card">
            <div class="event-date"><span>${event.month}</span><strong>${event.day}</strong></div>
            <div><h3>${event.title}</h3><p>${event.meta}</p></div>
            <a href="#contact" aria-label="Learn about ${event.title}">→</a>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="contact-section" id="contact">
      <div>
        <p class="eyebrow">We saved you a seat</p>
        <h2>New here? You belong.</h2>
      </div>
      <a class="button button-light" href="mailto:hello@pobitrobani.org">Plan your visit</a>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="/"><span class="brand-mark">✦</span><span><strong>POBITRO BANI</strong><small>COMMUNITY CHURCH</small></span></a>
    <div><p>1280 Main Street</p><p>Sunday worship · 9:00 & 11:00 AM</p></div>
    <div class="footer-links"><a href="#">Instagram</a><a href="#">YouTube</a><a href="mailto:hello@pobitrobani.org">Contact</a></div>
  </footer>
`

const menuButton = document.querySelector('.menu-button')
const nav = document.querySelector('.nav-links')
const dropdownToggles = nav.querySelectorAll('.nav-dropdown-toggle')

const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false')
  menuButton.setAttribute('aria-label', 'Open menu')
  nav.classList.remove('open')
  dropdownToggles.forEach(toggle => {
    toggle.setAttribute('aria-expanded', 'false')
    toggle.closest('.nav-dropdown').classList.remove('open')
  })
  document.body.classList.remove('menu-open')
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true'
  menuButton.setAttribute('aria-expanded', String(!open))
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu')
  nav.classList.toggle('open', !open)
  document.body.classList.toggle('menu-open', !open)
})

document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu()
})

dropdownToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true'
    dropdownToggles.forEach(otherToggle => {
      const isOpen = otherToggle === toggle && !open
      otherToggle.setAttribute('aria-expanded', String(isOpen))
      otherToggle.closest('.nav-dropdown').classList.toggle('open', isOpen)
    })
  })
})

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', closeMenu)
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu()
})

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu()
})

const particleCanvas = document.querySelector('.divine-particles')

if (particleCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const context = particleCanvas.getContext('2d')
  let particles = []
  let animationFrame

  const resizeParticles = () => {
    const bounds = particleCanvas.parentElement.getBoundingClientRect()
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    particleCanvas.width = Math.round(bounds.width * pixelRatio)
    particleCanvas.height = Math.round(bounds.height * pixelRatio)
    particleCanvas.style.width = `${bounds.width}px`
    particleCanvas.style.height = `${bounds.height}px`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

    const count = window.innerWidth < 560 ? 28 : window.innerWidth < 900 ? 42 : 72
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * bounds.width,
      y: Math.random() * bounds.height,
      radius: Math.random() * 1.6 + .35,
      speedY: -(Math.random() * .18 + .05),
      speedX: (Math.random() - .5) * .12,
      alpha: Math.random() * .65 + .18,
      pulse: Math.random() * Math.PI * 2,
      isCross: Math.random() > .82,
      rotation: Math.random() * Math.PI,
    }))
  }

  const drawParticles = () => {
    const bounds = particleCanvas.parentElement.getBoundingClientRect()
    context.clearRect(0, 0, bounds.width, bounds.height)

    particles.forEach(particle => {
      particle.y += particle.speedY
      particle.x += particle.speedX + Math.sin(particle.pulse) * .025
      particle.pulse += .012

      if (particle.y < -10) {
        particle.y = bounds.height + 10
        particle.x = Math.random() * bounds.width
      }
      if (particle.x < -10) particle.x = bounds.width + 10
      if (particle.x > bounds.width + 10) particle.x = -10

      const pulse = .65 + Math.sin(particle.pulse) * .35
      context.beginPath()
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      context.fillStyle = `rgba(244, 211, 139, ${particle.alpha * pulse})`
      context.shadowColor = 'rgba(214, 185, 121, .82)'
      context.shadowBlur = 7
      context.fill()

      if (particle.isCross) {
        context.save()
        context.translate(particle.x, particle.y)
        context.rotate(particle.rotation * .12)
        context.fillStyle = `rgba(255, 232, 163, ${particle.alpha * pulse})`
        context.shadowColor = 'rgba(214, 185, 121, .95)'
        context.shadowBlur = 10
        const crossSize = Math.max(3, particle.radius * 3.4)
        context.fillRect(-crossSize * .22, -crossSize * .8, crossSize * .44, crossSize * 1.6)
        context.fillRect(-crossSize * .72, -crossSize * .42, crossSize * 1.44, crossSize * .44)
        context.restore()
      }
    })

    context.shadowBlur = 0
    animationFrame = requestAnimationFrame(drawParticles)
  }

  resizeParticles()
  drawParticles()
  window.addEventListener('resize', resizeParticles)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(animationFrame)
    else drawParticles()
  })
}
