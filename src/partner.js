import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="site-header inner-page-header">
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
          <a href="/partner.html" aria-current="page">Partner</a>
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
      <a href="/#sermons">Sermons</a>
      <a href="/#visit">Visit</a>
      <a class="nav-cta" href="/#contact">Plan a visit</a>
    </nav>
  </header>

  <main class="mission-main partner-main">
    <section class="mission-hero partner-hero">
      <div class="mission-hero-shade"></div>
      <div class="mission-hero-content">
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Partner</span>
        </nav>
        <div class="mission-emblem" aria-hidden="true"><span>✝</span></div>
        <p class="eyebrow">Shared purpose</p>
        <h1>Partner with<br /><span>Purpose</span></h1>
        <p class="mission-hero-lead">Together, we can build a more connected and caring community.</p>
      </div>
    </section>

    <section class="partner-intro">
      <p class="eyebrow dark">Stronger together</p>
      <h2>Good work grows through<br />meaningful connection.</h2>
      <p>We welcome conversations with people and organizations who share a desire to serve with compassion. Partnership begins with listening, shared values, and a clear purpose.</p>
    </section>

    <section class="partner-opportunities">
      <div class="partner-heading">
        <div>
          <p class="eyebrow dark">Ways to connect</p>
          <h2>Ideas to shape together</h2>
        </div>
        <p>These are starting points for conversation. Adapt them to reflect the partnerships and opportunities your church actually offers.</p>
      </div>
      <div class="partner-grid">
        <article class="partner-card">
          <span>01</span>
          <h3>Serve together</h3>
          <p>Explore a shared service opportunity that responds to a need in the community.</p>
        </article>
        <article class="partner-card">
          <span>02</span>
          <h3>Share your gifts</h3>
          <p>Bring your experience, skills, or perspective into a collaborative conversation.</p>
        </article>
        <article class="partner-card">
          <span>03</span>
          <h3>Build connection</h3>
          <p>Start a relationship rooted in mutual care, trust, and a shared sense of purpose.</p>
        </article>
      </div>
    </section>

    <section class="contact-section mission-contact partner-contact">
      <div>
        <p class="eyebrow">Let’s begin a conversation</p>
        <h2>There is more we can do together.</h2>
      </div>
      <a class="button button-light" href="mailto:hello@pobitrobani.org?subject=Partnership%20conversation">Get in touch</a>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="/"><span class="brand-mark">✦</span><span><strong>POBITRO BANI</strong><small>COMMUNITY CHURCH</small></span></a>
    <div><p>1280 Main Street</p><p>Sunday worship · 9:00 &amp; 11:00 AM</p></div>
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

document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu()
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu()
})
