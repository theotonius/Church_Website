import './style.css'
import { services } from './content.js'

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
          <a href="/partner.html">Partner</a>
        </div>
      </div>
      <div class="nav-dropdown service-dropdown">
        <button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="service-submenu">
          Service <span class="dropdown-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="nav-submenu" id="service-submenu">
          <a href="#programs">Program</a>
          <a href="/#events">Upcoming Events</a>
        </div>
      </div>
      <a href="/#sermons">Sermons</a>
      <a href="/#visit">Visit</a>
      <a class="nav-cta" href="/#contact">Plan a visit</a>
    </nav>
  </header>

  <main class="mission-main programs-main">
    <section class="mission-hero programs-hero">
      <div class="mission-hero-shade"></div>
      <div class="mission-hero-content">
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Programs</span>
        </nav>
        <div class="mission-emblem" aria-hidden="true"><span>✝</span></div>
        <p class="eyebrow">Gather in faith</p>
        <h1>Our <span>Programs</span></h1>
        <p class="mission-hero-lead">Find a time to worship, connect, and share life together.</p>
      </div>
    </section>

    <section class="programs-page-section" id="programs">
      <div class="programs-page-heading">
        <p class="eyebrow dark">Worship with us</p>
      </div>
      <div class="programs-page-grid">
        ${services.map((service, index) => `
          <article class="program-card">
            <div class="program-card-image-wrap">
              <img class="program-card-image" src="${service.image}" alt="${service.imageAlt}" loading="lazy" />
              <span class="program-card-number">${String(index + 1).padStart(2, '0')}</span>
            </div>
            <div class="program-card-content">
              <p class="program-day">${service.day}</p>
              <h3>${service.type}</h3>
              <p class="program-description">${service.description}</p>
              <p class="program-time"><span aria-hidden="true">◷</span>${service.time}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="contact-section mission-contact programs-contact">
      <div>
        <p class="eyebrow">We saved you a seat</p>
        <h2>We look forward to seeing you.</h2>
      </div>
      <a class="button button-light" href="/#visit">Plan your visit</a>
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
