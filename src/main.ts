import './style.css'
import { bookingEmail, bookingEndpoint, submitBooking } from './booking'

const arrow = '<span aria-hidden="true">↗</span>'
const events = [
  { name: 'The start of forever', category: 'Weddings', image: 'wedding', detail: 'The little glances. The big yes. Every in-between moment.', number: '01' },
  { name: 'Another trip around the sun', category: 'Celebrations', image: 'party', detail: 'Birthdays, parties, and the people who make them unforgettable.', number: '02' },
  { name: 'A story worth celebrating', category: 'Launches', image: 'launch', detail: 'Book launches and brand events, captured with intention.', number: '03' },
  { name: 'Here’s to what comes next', category: 'Graduations', image: 'graduation', detail: 'A new chapter deserves more than a camera-roll memory.', number: '04' },
]

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <a class="brand" href="#" aria-label="CapturedByMahtilda home"><span class="brand-icon" aria-hidden="true">c<span>m</span></span><span>Captured<span class="brand-light">ByMahtilda</span><small>EVENT CONTENT CREATOR</small></span></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation"><span></span><span></span></button>
    <nav id="navigation" aria-label="Main navigation"><a href="#work">The moments</a><a href="#about">Meet Mahtilda</a><a href="#services">The experience</a><a class="nav-book" href="#booking">Let’s create ${arrow}</a></nav>
  </header>
  <main id="main">
    <section class="hero section-shell">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> YOUR MOMENTS. A LITTLE MORE MAGIC.</p>
        <h1>Life happens.<br>Let’s <em>capture</em><br>the <span class="outlined">feeling.</span><span class="hero-star" aria-hidden="true">✳</span></h1>
        <div class="hero-bottom"><p>For the days you wish you could replay.<br>Beautiful, behind-the-scenes event content.<br>Made for your memories. Ready for your feed.</p><a class="button button-lime" href="#booking">Make it a memory ${arrow}</a></div>
      </div>
      <div class="hero-visual">
        <img class="hero-image" src="/images/wedding.jpg" alt="A couple sharing a joyful moment on their wedding day" fetchpriority="high" width="1100" height="1400">
        <div class="visual-top"><span><span class="record-dot"></span> REC</span><span>THE GOOD STUFF, UNFILTERED</span></div>
        <div class="image-caption"><span>Not just how it looked.<br><em>How it felt.</em></span><a href="#work" class="round-link" aria-label="Explore the moments">${arrow}</a></div>
        <div class="floating-note"><span aria-hidden="true">✦</span><span>Be in the moment.<br><strong>I’ll take care of the memories.</strong></span></div>
      </div>
      <div class="hero-foot"><span>REAL MOMENTS. MAIN-CHARACTER ENERGY.</span><a href="#work">SCROLL TO FEEL SOMETHING <span aria-hidden="true">↓</span></a></div>
    </section>
    <div class="event-strip" aria-label="Events we capture"><div>WEDDINGS <span>✳</span> BIRTHDAYS <span>✳</span> BOOK LAUNCHES <span>✳</span> GRADUATIONS <span>✳</span> PARTIES <span>✳</span> YOUR NEXT BIG THING <span>✳</span></div></div>
    <section class="work section-shell section-space" id="work">
      <div class="section-heading"><div><p class="eyebrow">01 / THE MOMENTS</p><h2>Big days.<br><em>Little details.</em></h2></div><p>From the first happy tear to the last dance.<br>This is the kind of magic we’re here for.</p></div>
      <div class="work-toolbar"><div class="filters" role="group" aria-label="Filter event inspiration">${['All moments', 'Weddings', 'Celebrations', 'Launches', 'Graduations'].map((filter, i) => `<button class="filter ${i === 0 ? 'active' : ''}" data-filter="${filter}" aria-pressed="${i === 0}">${filter}</button>`).join('')}</div><span class="sample-label">A MOODBOARD OF WHAT’S POSSIBLE</span></div>
      <div class="work-grid">${events.map(event => `<button class="work-card" data-category="${event.category}" data-event="${event.number}" aria-label="Explore ${event.category.toLowerCase()} content inspiration"><div class="card-image"><img src="/images/${event.image}.jpg" alt="${event.detail}" loading="lazy" width="900" height="1100"><span class="card-category">${event.category}</span><span class="card-arrow">${arrow}</span></div><div class="card-title"><h3>${event.name}</h3><span>${event.number}</span></div></button>`).join('')}</div>
      <p class="work-disclaimer">Inspiration imagery, not client work. Your story will be uniquely yours.</p>
    </section>
    <section class="about section-shell section-space" id="about">
      <div class="about-art"><img src="/images/details.jpg" alt="An intimate celebration table with beautiful flowers and thoughtful details" loading="lazy" width="1000" height="1200"><div class="about-sticker">less posing.<br><em>more living.</em><span aria-hidden="true">✳</span></div></div>
      <div class="about-copy"><p class="eyebrow">02 / YOUR EXTRA PAIR OF EYES</p><h2>You live it.<br><em>I’ll keep it.</em></h2><p class="intro">Hi, I’m Mahtilda — the person behind the lens, catching the moments you didn’t even know you’d want to remember.</p><p>The stolen glances. Your friends hyping you up. That one dance move. I create candid, social-ready content that brings you right back to the feeling.</p><p>Wedding, birthday, book launch, graduation, or just a really good reason to celebrate — you deserve to be fully there. Let me capture the rest.</p><a class="text-link" href="#booking">Tell me your story ${arrow}</a></div>
    </section>
    <section class="services section-shell section-space" id="services">
      <div class="section-heading"><div><p class="eyebrow">03 / THE EXPERIENCE</p><h2>Your day.<br><em>Your kind of content.</em></h2></div><p>No one-size-fits-all moments.<br>No one-size-fits-all coverage.</p></div>
      <div class="service-grid">
        <article class="service-card"><div class="service-top"><span>01</span><span aria-hidden="true">✧</span></div><p class="eyebrow">SHORT & SWEET</p><h3>The little<br>celebration.</h3><p>For intimate birthdays, book launches, and the moments that deserve their own spotlight.</p><ul><li>Focused event coverage</li><li>Candid photos & video clips</li><li>A curated highlight reel</li></ul><a href="#booking" class="text-link" data-package="The little celebration">Let’s talk details ${arrow}</a></article>
        <article class="service-card featured"><div class="service-top"><span>02</span><span class="service-badge">THE FULL FEELING</span></div><p class="eyebrow">ALL THE GOOD STUFF</p><h3>The main<br>event.</h3><p>For weddings, milestone parties, and days with a story that unfolds from start to finish.</p><ul><li>Extended event coverage</li><li>Behind-the-scenes storytelling</li><li>Social-ready reels & raw moments</li></ul><a href="#booking" class="button button-lime" data-package="The main event">This sounds like my day ${arrow}</a></article>
        <article class="service-card"><div class="service-top"><span>03</span><span aria-hidden="true">✳</span></div><p class="eyebrow">MAKE IT YOURS</p><h3>A little<br>extra magic.</h3><p>Something different in mind? Let’s create a content experience around your unique event.</p><ul><li>Personalized creative direction</li><li>Flexible coverage & deliverables</li><li>Brand & multi-day events</li></ul><a href="#booking" class="text-link" data-package="A little extra magic">Create something together ${arrow}</a></article>
      </div><p class="service-note">Every event is different. Coverage, delivery timelines, and pricing are agreed together before booking.</p>
    </section>
    <section class="process section-shell section-space"><p class="eyebrow">GOOD MEMORIES. SIMPLE PROCESS.</p><div class="process-grid"><div><span>01 / SAY HELLO</span><h3>Tell me the vision.</h3><p>Your date, your event, your vibe. We’ll find the right fit together.</p></div><div><span>02 / BE FULLY THERE</span><h3>Enjoy your moment.</h3><p>Put your phone down. Celebrate with your people. I’ve got the content.</p></div><div><span>03 / RELIVE IT ALL</span><h3>Replay the feeling.</h3><p>Receive your memories on our agreed timeline. Watch, share, repeat.</p></div></div></section>
    <section class="booking section-shell section-space" id="booking">
      <div class="booking-copy"><p class="eyebrow"><span class="status-dot"></span> LET’S MAKE SOMETHING MEANINGFUL</p><h2>A good day.<br>An even better<br><em>memory.</em><span aria-hidden="true">✳</span></h2><p>Got a date in mind? A vision in your head?<br>I’d love to hear all about it.</p><a class="email-link" href="mailto:${bookingEmail}">${bookingEmail} ${arrow}</a></div>
      <form class="booking-form" action="${bookingEndpoint}" method="POST"><h3>Tell me what you’re celebrating.</h3><div class="form-row"><label>Your name<input name="name" autocomplete="name" placeholder="The main character" required maxlength="100"></label><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required maxlength="254"></label></div><div class="form-row"><label>What’s the occasion?<select name="event" required><option value="">Choose your event</option><option>Wedding</option><option>Birthday</option><option>Book launch</option><option>Graduation</option><option>Party</option><option>Brand event</option><option>Something else</option></select></label><label>Event date<input name="date" type="date" required></label></div><label>Where’s the magic happening?<input name="location" placeholder="City or venue" required maxlength="200"></label><label>Your vision<textarea name="message" rows="3" placeholder="Tell me the vibe, the details, and what you have in mind…" maxlength="2000"></textarea></label><input type="hidden" name="package" value=""><button class="button button-lime" type="submit">Let’s capture your day ${arrow}</button><p class="form-note">Your details are processed by <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Formspree</a> and sent to Mahtilda to follow up on your enquiry. Your date is not reserved until confirmed. Prefer email? Use the address above.</p><p id="form-status" role="status" aria-live="polite" tabindex="-1"></p></form>
    </section>
  </main>
  <footer class="footer section-shell"><a class="footer-brand" href="#">Captured<span>ByMahtilda</span><span class="footer-star" aria-hidden="true">✳</span></a><div class="footer-bottom"><p>YOUR LIFE. BEAUTIFULLY CAPTURED.</p><span>© ${new Date().getFullYear()} CapturedByMahtilda</span><a href="#main">BACK TO THE GOOD STUFF ↑</a></div></footer>
  <dialog class="event-dialog" aria-labelledby="dialog-title"><button class="dialog-close" aria-label="Close event inspiration">×</button><img id="dialog-image" alt="" width="900" height="1100"><div class="dialog-copy"><p class="eyebrow" id="dialog-category"></p><h2 id="dialog-title"></h2><p id="dialog-detail"></p><p class="work-disclaimer">Illustrative inspiration, not a client project.</p><a class="button button-lime" href="#booking" id="dialog-book">Let’s capture yours ${arrow}</a></div></dialog>
`

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!
const navigation = document.querySelector<HTMLElement>('#navigation')!
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
  menu.setAttribute('aria-label', 'Open navigation')
  navigation.classList.remove('open')
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  navigation.classList.toggle('open', open)
})
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu()
})
document.querySelectorAll<HTMLButtonElement>('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll<HTMLButtonElement>('.filter').forEach(filter => {
      filter.classList.toggle('active', filter === button)
      filter.setAttribute('aria-pressed', String(filter === button))
    })
    document.querySelectorAll<HTMLElement>('.work-card').forEach(card => {
      card.hidden = button.dataset.filter !== 'All moments' && card.dataset.category !== button.dataset.filter
    })
  })
})

const dialog = document.querySelector<HTMLDialogElement>('.event-dialog')!
dialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    dialog.close()
  }
})
document.querySelectorAll<HTMLButtonElement>('.work-card').forEach(card => {
  card.addEventListener('click', () => {
    const event = events.find(item => item.number === card.dataset.event)!
    const image = document.querySelector<HTMLImageElement>('#dialog-image')!
    image.src = `/images/${event.image}.jpg`
    image.alt = event.detail
    document.querySelector('#dialog-category')!.textContent = event.category
    document.querySelector('#dialog-title')!.textContent = event.name
    document.querySelector('#dialog-detail')!.textContent = event.detail
    dialog.showModal()
  })
})
document.querySelector('.dialog-close')!.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  }
})
document.querySelector('#dialog-book')!.addEventListener('click', () => dialog.close())

const form = document.querySelector<HTMLFormElement>('.booking-form')!
const formStatus = document.querySelector<HTMLElement>('#form-status')!
const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!
let sending = false
function clearStatus() {
  if (!sending) formStatus.textContent = ''
}
form.addEventListener('input', clearStatus)
form.addEventListener('change', clearStatus)
const dateInput = form.elements.namedItem('date') as HTMLInputElement
const today = new Date()
dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
document.querySelectorAll<HTMLAnchorElement>('[data-package]').forEach(link => {
  link.addEventListener('click', () => {
    if (sending) return
    clearStatus()
    const packageInput = form.elements.namedItem('package') as HTMLInputElement
    packageInput.value = link.dataset.package ?? ''
    document.querySelector('#form-status')!.textContent = `Interested in: ${packageInput.value}. Tell me about your event below.`
  })
})
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (sending || !form.reportValidity()) return
  const values = new FormData(form)
  const get = (name: string) => String(values.get(name) ?? '').trim()
  if (['name', 'email', 'location'].some(name => !get(name))) {
    formStatus.textContent = 'Please enter your name, email, and event location.'
    formStatus.focus()
    return
  }
  sending = true
  submitButton.disabled = true
  submitButton.textContent = 'Sending your enquiry…'
  form.setAttribute('aria-busy', 'true')
  const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')
  controls.forEach(control => { control.disabled = true })
  formStatus.textContent = 'Sending your enquiry…'
  try {
    await submitBooking({ name: get('name'), email: get('email'), event: get('event'), date: get('date'), location: get('location'), message: get('message'), package: get('package') })
    form.reset()
    formStatus.textContent = 'Thank you! Your enquiry has been submitted to Mahtilda. She’ll follow up by email. Your date is not reserved until confirmed.'
  } catch (error) {
    console.error('Enquiry submission failed', error instanceof Error ? error.message : 'Unknown error')
    formStatus.textContent = error instanceof Error && !['TypeError', 'TimeoutError', 'SyntaxError', 'AbortError'].includes(error.name)
      ? error.message
      : 'We could not confirm your enquiry was sent. Your details are still here. Please email Mahtilda directly before trying again.'
  } finally {
    sending = false
    controls.forEach(control => { control.disabled = false })
    submitButton.disabled = false
    submitButton.innerHTML = `Let’s capture your day ${arrow}`
    form.removeAttribute('aria-busy')
    formStatus.focus()
  }
})
