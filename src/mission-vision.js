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
          <a href="/mission-vision.html" aria-current="page">Mission &amp; Vision</a>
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
      <a href="/#sermons">Sermons</a>
      <a href="/#visit">Visit</a>
      <a class="nav-cta" href="/#contact">Plan a visit</a>
    </nav>
  </header>

  <main class="mission-main">
    <section class="mission-hero">
      <div class="mission-hero-shade"></div>
      <div class="mission-hero-content">
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Mission &amp; Vision</span>
        </nav>
        <div class="mission-emblem" aria-hidden="true"><span>✝</span></div>
        <p class="eyebrow">Our foundation</p>
        <h1>Mission <span>&amp;</span><br />Vision</h1>
        <p class="mission-hero-lead">The purpose that shapes how we worship, grow, and serve.</p>
      </div>
    </section>

    <section class="mission-section">
      <article class="mission-card">
        <span class="mission-card-number" aria-hidden="true">01</span>
        <p class="eyebrow dark">Our mission</p>
        <h2>To lead people into a living faith.</h2>
        <p>We exist to share the hope of Christ, cultivate a welcoming community, and help every person grow in grace through worship, service, and meaningful relationships.</p>
      </article>
      <article class="mission-card">
        <span class="mission-card-number" aria-hidden="true">02</span>
        <p class="eyebrow dark">Our vision</p>
        <h2>A community transformed by sacred love.</h2>
        <p>We envision a church where every generation encounters God, discovers purpose, serves with compassion, and carries light into homes and communities.</p>
      </article>
    </section>

    <section class="values-section">
      <div class="values-heading">
        <div>
          <p class="eyebrow dark">What guides us</p>
          <h2>Faith expressed<br />through action</h2>
        </div>
        <p class="values-intro">These shared commitments shape the way we welcome, care for, and serve our community.</p>
      </div>
      <div class="values-grid">
        <article><span class="value-number">01</span><h3>Faith</h3><p>We seek Christ honestly and make room for every step of the spiritual journey.</p></article>
        <article><span class="value-number">02</span><h3>Community</h3><p>We belong to one another and care for people with patience, warmth, and respect.</p></article>
        <article><span class="value-number">03</span><h3>Service</h3><p>We put faith into action through generous, practical service to our neighbors.</p></article>
      </div>
    </section>

    <section class="contact-section mission-contact">
      <div>
        <p class="eyebrow">Walk with us</p>
        <h2>Discover your place.</h2>
      </div>
      <a class="button button-light" href="/#visit">Join Sunday Mass</a>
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
