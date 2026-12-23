import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import mindtrekScreenshot from './assets/mindtrek.png'
import './App.css'

function Mark({ light = false, className = '' }) {
  return <span className={`mark ${light ? 'mark-light' : ''} ${className}`} aria-hidden="true"><svg viewBox="0 0 48 48" role="presentation"><path d="M5 5h38v38H5z" /><circle cx="24" cy="24" r="17" /></svg></span>
}

const services = [
  { no: '01', title: 'Websites &\neCommerce', tag: 'DIGITAL PRESENCE', text: 'A sharper first impression, a smoother path to purchase, and a website that feels like it was made for your business.', points: ['Brand-led websites', 'Online stores that make sense', 'Search-ready foundations'], tone: 'sage' },
  { no: '02', title: 'Small business\nautomation', tag: 'LESS BUSYWORK', text: 'Thoughtful systems that take repetitive tasks off your plate, connect the tools you already use, and give your time back.', points: ['Workflow mapping', 'Practical integrations', 'Automations that fit'], tone: 'clay' },
]

function Arrow({ diagonal = false }) { return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span> }

function ContactForm() {
  const contactForm = useRef(null)
  const [formStatus, setFormStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')

  async function handleContactSubmit(event) {
    event.preventDefault()

    const form = contactForm.current
    const config = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }

    if (!config.serviceId || !config.templateId || !config.publicKey) {
      setFormStatus('error')
      setFormMessage('The online form is temporarily unavailable. Please email enquiries@roundpegsolutions.com.au instead.')
      return
    }

    setFormStatus('sending')
    setFormMessage('')

    try {
      await emailjs.sendForm(
        config.serviceId,
        config.templateId,
        form,
        {
          publicKey: config.publicKey,
          limitRate: { id: 'contact-form', throttle: 10000 },
        },
      )
      setFormStatus('success')
      setFormMessage('Thanks for getting in touch. Your enquiry has been sent.')
      form.reset()
    } catch {
      setFormStatus('error')
      setFormMessage('We could not send your enquiry just now. Please email enquiries@roundpegsolutions.com.au instead.')
    }
  }

  return <form ref={contactForm} className="contact-form" onSubmit={handleContactSubmit}>
    <div className="contact-fields">
      <label>Business name<input name="business_name" autoComplete="organization" required /></label>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength="30" /></label>
      <label className="contact-field-wide">Service you’re interested in<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Business Website</option><option>eCommerce Store</option><option>Automation</option><option>Both services</option><option>Something else</option></select></label>
      <label className="contact-field-wide">Tell me about your business<textarea name="business_description" rows="3" placeholder="What does your business do?" /></label>
      <label className="contact-field-wide">What information are you looking for?<textarea name="message" rows="4" placeholder="Tell me a little about what you need help with…" required /></label>
    </div>
    <div className="contact-form-bottom"><button className="button button-light" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending…' : 'Send your enquiry'} <Arrow diagonal /></button>
      <span className="contact-form-status" aria-live="polite">{formStatus === 'success' ? 'Thanks — your enquiry has been sent.' : formStatus === 'error' ? 'Something went wrong. Please try again shortly.' : 'We’ll get back to you as soon as we can.'}</span>
    </div>
  </form>
}

function routeFromPathname() {
  const pathname = window.location.pathname.replace(/\/+$/, '')
  if (pathname.endsWith('/services/websites-ecommerce')) return 'websites-ecommerce'
  if (pathname.endsWith('/services/small-business-automation')) return 'small-business-automation'
  return ''
}

const websitePackages = [
  {
    name: 'Business website',
    price: '$1,200',
    description: 'A considered, search-ready website to give your business a clear place online.',
    inclusions: ['Search engine optimisation (SEO) foundation', 'Hosting', 'Maintenance', 'Unlimited styling and content updates for 12 months'],
  },
  {
    name: 'eCommerce website',
    price: '$5,000',
    description: 'A polished online store designed to make browsing and buying feel straightforward.',
    inclusions: ['Search engine optimisation (SEO) foundation', 'Analytics', 'Maintenance', 'Unlimited product, styling and content updates for 12 months'],
  },
]

function WebsiteCommercePage() {
  return <>
    <header className="site-header detail-header">
      <a className="brand" href="../../" aria-label="Round Peg Solutions home"><Mark /><span>round peg<br /><b>solutions</b></span></a>
      <nav className="nav detail-nav" aria-label="Page navigation"><a href="../../#services">Back to services</a><a className="nav-cta" href="../../#contact">Get in touch <Arrow diagonal /></a></nav>
    </header>
    <main className="service-detail" id="top">
      <section className="detail-hero website-hero">
        <p className="eyebrow"><i /> WEBSITE DESIGN & ECOMMERCE</p>
        <h1>Websites<br /><em>& eCommerce.</em></h1>
        <p>From a clear, confident business website to a store that makes buying easy, get practical digital work with a real person alongside you.</p>
        <a className="button button-dark" href="#packages">See starting prices <Arrow /></a>
        <span className="detail-stamp">PLAIN TALK<br />THOUGHTFUL BUILD</span>
      </section>
      <section className="package-section" id="packages">
        <div className="package-heading"><div><p className="eyebrow">STARTING PRICES</p><h2>Clear from<br />the <em>start.</em></h2></div><p>Every project is different. These starting prices make it easier to see which kind of build fits; we’ll confirm the scope and final quote together before work begins.</p></div>
        <div className="package-grid">{websitePackages.map((item, index) => <article className={`package-card ${index === 1 ? 'package-clay' : ''}`} key={item.name}>
          <div className="package-card-top"><span>0{index + 1} / {index === 0 ? 'SMALL BUSINESS' : 'ONLINE STORE'}</span><span aria-hidden="true">{index === 0 ? '↗' : '◉'}</span></div>
          <h3>{item.name}</h3><p className="package-desc">{item.description}</p>
          <div className="price"><span>STARTING AT</span><strong>{item.price}</strong></div>
          <h4>Includes</h4>
          <ul className="included-list">{item.inclusions.map((line) => <li key={line}><span aria-hidden="true">✓</span>{line}</li>)}</ul>
        </article>)}</div>
        <p className="price-footnote">Ongoing care is optional after the included first 12 months. Annual prices may increase with inflation. Unlimited updates cover the items listed for each package; new features are scoped and quoted separately.</p>
      </section>
      <section className="detail-addons"><div><p className="eyebrow">OPTIONAL, SCOPED TO YOUR NEEDS</p><h2>A little extra<br /><em>help?</em></h2></div><div><p>Useful additions can be quoted separately, so you only pay for what your project needs.</p><ul><li>Domain and hosting setup</li><li>Moving existing content or products</li><li>Analytics setup</li></ul></div></section>
      <section className="human-section">
        <div className="human-mark"><Mark light /><span>GOOD WORK.<br />GOOD COMMUNICATION.</span></div>
        <div className="human-copy"><p className="eyebrow">A REAL PERSON, ALL THE WAY THROUGH</p><h2>No ticket maze.<br /><em>Just a conversation.</em></h2><p>You’ll deal with a real person who takes the time to understand your business, explain the options and keep you in the loop. After launch, you can choose the annual care option for ongoing maintenance and updates—or simply get in touch when you’re ready to scope something new.</p><div className="handover-note"><span>ALSO INCLUDED</span><strong>A clear handover, so you know how to use and manage what we’ve built.</strong></div><a className="button button-light" href="../../#contact">Talk through your project <Arrow /></a></div>
      </section>
      <section className="detail-next"><p className="eyebrow">NOT SURE WHAT YOU NEED YET?</p><h2>We’ll work it out<br />with <em>you.</em></h2><a href="../../#contact" className="button button-dark">Start with a conversation <Arrow diagonal /></a></section>
    </main>
    <footer><a className="brand footer-brand" href="../../"><Mark light /><span>round peg<br /><b>solutions</b></span></a><span>WEB & SYSTEMS THAT FIT REAL LIFE.</span><span>© {new Date().getFullYear()} ROUND PEG SOLUTIONS</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
  </>
}

function AutomationPage() {
  return <>
    <header className="site-header detail-header">
      <a className="brand" href="../../" aria-label="Round Peg Solutions home"><Mark /><span>round peg<br /><b>solutions</b></span></a>
      <nav className="nav detail-nav" aria-label="Page navigation"><a href="../../#services">Back to services</a><a className="nav-cta" href="../../#contact">Get in touch <Arrow diagonal /></a></nav>
    </header>
    <main className="automation-detail" id="top">
      <section className="detail-hero automation-hero">
        <p className="eyebrow"><i /> SMALL BUSINESS AUTOMATION</p>
        <h1>Less busywork.<br /><em>More breathing room.</em></h1>
        <p>Practical automation starts with understanding how your business works today. We’ll look at the tasks slowing you down and find an approach that fits your needs, tools and budget.</p>
        <a className="button button-dark" href="../../#contact">Discuss a free consultation <Arrow diagonal /></a>
        <span className="detail-stamp">FREE FIRST CHAT<br />NO OBLIGATION</span>
      </section>
      <section className="automation-discovery">
        <div><p className="eyebrow">NO TWO BUSINESSES ARE THE SAME</p><h2>Start with your<br /><em>real pain points.</em></h2></div>
        <div><p>We offer a free consultation to hear what’s taking too much time, what keeps getting missed, and what you’d like to work better. We’ll consider your current process and tools before recommending anything.</p><p>There’s no one-size-fits-all package and no pressure to proceed. If there’s a good-fit opportunity, we’ll provide a written proposal with the recommended approach, scope, timing and cost—at no obligation.</p></div>
      </section>
      <section className="automation-examples"><div className="automation-examples-head"><p className="eyebrow">POSSIBLE PLACES TO START</p><h2>Where does the<br />busywork <em>live?</em></h2><p>These are common examples to explore in a consultation. The right solution depends on your actual workflow.</p></div><div className="automation-example-list"><article><span>01</span><div><h3>Repeated admin</h3><p>Tasks that involve copying, checking or re-entering the same information.</p></div></article><article><span>02</span><div><h3>Follow-ups and reminders</h3><p>Routine prompts or next steps that are easy to lose track of when things get busy.</p></div></article><article><span>03</span><div><h3>Tools that don’t talk</h3><p>Information that needs to move between the tools you already use.</p></div></article><article><span>04</span><div><h3>Repeat reports and documents</h3><p>Regular information-gathering or document tasks that take the same steps each time.</p></div></article></div></section>
      <section className="automation-process"><p className="eyebrow">A CLEAR, LOW-PRESSURE PROCESS</p><h2>From “this takes too long”<br />to <em>something that fits.</em></h2><div className="automation-steps"><article><span>01 / LISTEN</span><h3>Free consultation</h3><p>Talk through your business, current tools and the things that are causing friction.</p></article><article><span>02 / UNDERSTAND</span><h3>Assess the workflow</h3><p>I look at your needs and pain points, then identify where a practical change may help.</p></article><article><span>03 / PROPOSE</span><h3>Get a clear proposal</h3><p>Receive a tailored recommendation with the scope, timing and price. No obligation to accept.</p></article><article><span>04 / IF YOU PROCEED</span><h3>Build, test, hand over</h3><p>We work through the agreed solution, check it with you, and provide a clear handover.</p></article></div></section>
      <section className="automation-human"><div className="human-mark"><Mark light /><span>REAL PERSON.<br />PRACTICAL THINKING.</span></div><div><p className="eyebrow">A HUMAN PARTNER, NOT A BLACK BOX</p><h2>Understand it.<br /><em>Then automate it.</em></h2><p>You’ll be able to talk through the problem with a real person who listens, explains the trade-offs in plain language and keeps you involved. If you’d like help after handover, ongoing support can be discussed as part of your proposal.</p><a className="button button-light" href="../../#contact">Ask about a free consultation <Arrow /></a></div></section>
      <section className="detail-next"><p className="eyebrow">NO PRESSURE. JUST A FIRST CHAT.</p><h2>Let’s find the<br /><em>right fit.</em></h2><a href="../../#contact" className="button button-dark">Talk through your workflow <Arrow diagonal /></a></section>
    </main>
    <footer><a className="brand footer-brand" href="../../"><Mark light /><span>round peg<br /><b>solutions</b></span></a><span>WEB & SYSTEMS THAT FIT REAL LIFE.</span><span>© {new Date().getFullYear()} ROUND PEG SOLUTIONS</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
  </>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, setRoute] = useState(() => (window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : '') || routeFromPathname())

  useEffect(() => {
    const handleRoute = () => {
      const isAppRoute = window.location.hash.startsWith('#/')
      const nextRoute = (isAppRoute ? window.location.hash.slice(2) : '') || routeFromPathname()
      setRoute(nextRoute)
      if (isAppRoute && (nextRoute === 'websites-ecommerce' || nextRoute === 'small-business-automation')) {
        window.scrollTo(0, 0)
      } else if (isAppRoute && nextRoute) {
        window.requestAnimationFrame(() => document.getElementById(nextRoute)?.scrollIntoView())
      } else if (isAppRoute) {
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('hashchange', handleRoute)
    handleRoute()
    return () => window.removeEventListener('hashchange', handleRoute)
  }, [])

  if (route === 'websites-ecommerce') return <WebsiteCommercePage />
  if (route === 'small-business-automation') return <AutomationPage />

  return <>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Round Peg Solutions home"><Mark /><span>round peg<br /><b>solutions</b></span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close −' : 'Menu +'}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
        <a href="#services">What we do</a><a href="#approach">How we work</a><a href="#about">About</a><a className="nav-cta" href="#contact">Let’s talk <Arrow diagonal /></a>
      </nav>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow"><i /> GOOD TECH. NO BIG EGO.</p>
          <h1>Technology<br />that fits<br />your <em>business.</em></h1>
          <p className="hero-intro">Digital tools should fit the way you work. We make websites and systems that help small businesses move forward—with clarity, care, and a little more character.</p>
          <a className="button button-dark" href="#services">See what we do <Arrow /></a>
          <div className="hero-note"><span>INDEPENDENT BY DESIGN</span><span>BUILT AROUND YOUR BUSINESS</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract circle and square illustration">
          <div className="art-grid"></div><div className="art-frame"><div className="art-circle"></div><div className="art-notch"></div></div>
          <div className="art-stamp"><Mark light /><span>ROOM<br />TO FIT</span></div><span className="art-caption">A DIFFERENT SHAPE OF TECH PARTNER</span><span className="art-number">R/P — 01</span>
        </div>
      </section>
      <div className="ticker" aria-label="Round Peg Solutions: websites, eCommerce and small business automation"><div className="ticker-track" aria-hidden="true"><span className="ticker-content">WEBSITES <i>✳</i> ECOMMERCE <i>✳</i> SMALL BUSINESS AUTOMATION <i>✳</i> BUILT TO FIT <i>✳</i></span><span className="ticker-content">WEBSITES <i>✳</i> ECOMMERCE <i>✳</i> SMALL BUSINESS AUTOMATION <i>✳</i> BUILT TO FIT <i>✳</i></span></div></div>
      <section className="services section" id="services">
        <div className="section-heading"><div><p className="eyebrow">01 / WHAT WE DO</p><h2>Good work starts<br />with <em>the right fit.</em></h2></div><p className="section-lede">No off-the-shelf answers. Just useful digital work, shaped around the way your business actually runs.</p></div>
        <div className="service-grid">{services.map((s) => <article className={`service-card ${s.tone}`} key={s.no}><div className="card-top"><span>{s.no} / {s.tag}</span><span className="card-symbol">{s.no === '01' ? '↗' : '⌘'}</span></div><h3>{s.title.split('\n').map((line) => <span key={line}>{line}<br /></span>)}</h3><p>{s.text}</p><ul>{s.points.map((point) => <li key={point}>{point}</li>)}</ul><a href={s.no === '01' ? './services/websites-ecommerce/' : './services/small-business-automation/'} className="text-link">Explore this service <Arrow /></a></article>)}</div>
      </section>
      <section className="manifesto" id="approach"><div className="manifesto-mark"><Mark light /><span>RPS<br />EST. FOR WHAT’S NEXT</span></div><div className="manifesto-content"><p className="eyebrow">02 / HOW WE WORK</p><h2>Small enough<br />to <em>listen.</em><br />Technical enough<br />to <em>make it work.</em></h2><div className="manifesto-bottom"><p>We start with your real-world friction. Then we find the simplest, most considered way to make it better—without the jargon.</p><a href="#contact" className="button button-light">A little about our approach <Arrow /></a></div></div><span className="manifesto-index">( 02 — 04 )</span></section>
      <section className="process section"><p className="eyebrow">03 / THE PROCESS</p><div className="process-head"><h2>Clear steps.<br /><em>No mystery.</em></h2><p>Good outcomes don’t need complicated theatre. Here’s how we get from “there has to be a better way” to a solution you can use.</p></div><div className="steps"><article><span>01</span><h3>Get curious</h3><p>We listen, ask the right questions, and get to the root of what’s not working.</p></article><article><span>02</span><h3>Make a plan</h3><p>A clear scope, practical recommendations, and no surprises hiding in the fine print.</p></article><article><span>03</span><h3>Build & refine</h3><p>Thoughtful work, shared along the way, shaped by your feedback and priorities.</p></article><article><span>04</span><h3>Leave you ready</h3><p>A confident handover, with the knowledge and support to keep things moving.</p></article></div></section>
      <section className="work-section"><div className="work-copy"><p className="eyebrow">04 / SELECTED WORK</p><h2>Real people.<br /><em>Real needs.</em></h2><p>We recently designed and built the Mindtrek Psychology website: a clear, considered digital home for the practice.</p><a href="#contact" className="text-link">Have a project in mind? <Arrow /></a></div><article className="work-card"><a className="work-screenshot-link" href="https://mindtrekpsych.com.au" target="_blank" rel="noreferrer"><img className="work-screenshot" src={mindtrekScreenshot} loading="lazy" decoding="async" alt="Screenshot of the Mindtrek Psychology home page, featuring a hot air balloon above a mountain landscape." /></a><div className="work-caption"><div><span className="eyebrow">WEBSITE DESIGN & BUILD</span><h3>Mindtrek Psychology</h3><p className="work-case-note">A completed client website project.</p></div><a className="text-link" href="https://mindtrekpsych.com.au" target="_blank" rel="noreferrer">View live website <Arrow diagonal /></a></div></article></section>
      <section className="about section" id="about"><div className="about-aside"><Mark /><span>THE THINKING<br />BEHIND THE BUILD</span></div><div className="about-copy"><p className="eyebrow">05 / A NOTE FROM THE FOUNDER</p><h2>Technology should feel like a <em>fit.</em></h2><p>Round Peg Solutions helps businesses with thoughtful technical work, without the theatre. We bring an engineering mindset, a collaborative approach, and respect for the people who have to live with what we build.</p><p>We’re here to make the complicated feel clearer—and to make technology earn its place in your day.</p><a className="text-link" href="#contact">Start a conversation <Arrow /></a></div></section>
      <section className="contact" id="contact"><div className="contact-intro"><p className="eyebrow">06 / YOUR MOVE</p><h2>Got a square peg<br />situation?</h2><p>Tell us what’s not fitting. We’ll help you figure out the next step.</p></div><ContactForm /><Mark light className="contact-watermark" /></section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><Mark light /><span>round peg<br /><b>solutions</b></span></a><span>WEB & SYSTEMS THAT FIT REAL LIFE.</span><span>© {new Date().getFullYear()} ROUND PEG SOLUTIONS</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
  </>
}

export default App
