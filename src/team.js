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
          <a href="/team.html" aria-current="page">Team</a>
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

  <main class="mission-main team-main">
    <section class="mission-hero team-hero">
      <div class="mission-hero-shade"></div>
      <div class="mission-hero-content">
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Our Team</span>
        </nav>
        <div class="mission-emblem" aria-hidden="true"><span>✝</span></div>
        <p class="eyebrow">Together in service</p>
        <h1>Meet the Team</h1>
        <p class="mission-hero-lead">The people who help our community worship, grow, and care for one another.</p>
      </div>
    </section>

    <section class="team-section">
      <div class="team-heading">
        <div>
          <p class="eyebrow dark">Our people</p>
          <h2>Called to serve.<br />Here for you.</h2>
        </div>
        <p>Every ministry is made stronger by people who offer their gifts with humility, faith, and care. Get to know the team serving the Pobitro Bani community.</p>
      </div>

      <div class="team-grid">
        <article class="team-card">
          <div class="team-portrait team-portrait-pastor">
            <img src="/images/team-michael.webp" alt="Team member portrait" />
          </div>
          <div class="team-card-content">
            <p class="eyebrow dark">Pastoral leadership</p>
            <h3>Pastor Name</h3>
            <p class="team-role">Lead Pastor</p>
            <p class="team-bio">Introduce the pastor’s ministry, experience, and commitment to guiding the congregation.</p>
          </div>
        </article>
        <article class="team-card">
          <div class="team-portrait team-portrait-worship">
            <img src="/images/team-member-2.webp" alt="Team member portrait" />
          </div>
          <div class="team-card-content">
            <p class="eyebrow dark">Worship &amp; formation</p>
            <h3>Worship Leader Name</h3>
            <p class="team-role">Worship Leader</p>
            <p class="team-bio">Share how this leader helps the community grow through worship and spiritual formation.</p>
          </div>
        </article>
        <article class="team-card">
          <div class="team-portrait team-portrait-community">
            <img src="/images/team-member-3.webp" alt="Team member portrait" />
          </div>
          <div class="team-card-content">
            <p class="eyebrow dark">Community care</p>
            <h3>Community Coordinator Name</h3>
            <p class="team-role">Community Coordinator</p>
            <p class="team-bio">Introduce the person coordinating outreach, practical care, and connection across the community.</p>
          </div>
        </article>
      </div>
    </section>

    <section class="contact-section mission-contact">
      <div>
        <p class="eyebrow">There is a place for you</p>
        <h2>Let’s grow together.</h2>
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
