import { useState, type ComponentType, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, MapPin, Sparkles, CalendarDays, ClipboardCheck, MessageCircle } from 'lucide-react'
import { illustrativeGallery, informationalPageMeta, photoIds } from './site-content'

type PageProps = { Header: ComponentType; Footer: ComponentType<{ navigate: (hash: string) => void }> }
type GalleryCategory = 'All spaces' | 'Commercial' | 'Residential'
const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const quoteHref = '/#request'
const appointmentHref = '/#appointment'

function PageHero({ eyebrow, title, accent, copy, image, alt, index = '01' }: { eyebrow: string; title: string; accent: string; copy: string; image: string; alt: string; index?: string }) {
  return <section className="inner-hero"><div className="inner-hero-copy"><div className="eyebrow"><span />{eyebrow}</div><h1>{title}<br /><em>{accent}</em></h1><p>{copy}</p><div className="inner-hero-actions"><a className="button button-orange" href={quoteHref}>Get a quote <ArrowRight size={17} /></a><a className="button button-outline" href={appointmentHref}>Request an appointment <ArrowUpRight size={16} /></a></div><span className="inner-hero-index">PROMADE GROUP <b>{index}</b></span></div><div className="inner-hero-image"><img src={photo(image, 1500)} alt={alt} /><span className="image-caption">Illustrative photography</span></div></section>
}

function SectionHeading({ label, title, text }: { label: string; title: string; text: string }) {
  return <div className="inner-intro"><div className="eyebrow"><span />{label}</div><div><h2>{title}</h2><p>{text}</p></div></div>
}

function Step({ number, icon, title, text }: { number: string; icon: ReactNode; title: string; text: string }) {
  return <article className="inner-step"><span className="step-number">{number}</span><span className="step-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>
}

function ClosingCta() {
  return <section className="inner-cta"><div><div className="eyebrow eyebrow-light"><span /> START A CONVERSATION</div><h2>Let’s talk about<br />your space.</h2><p>Share a few details and the PROMADE GROUP team will review your request.</p></div><div className="inner-hero-actions"><a className="button button-orange" href={quoteHref}>Get a quote <ArrowRight size={17} /></a><a className="button button-glass" href={appointmentHref}>Request an appointment <ArrowUpRight size={16} /></a></div></section>
}

function CommercialPage() {
  return <main className="inner-page commercial-page">
    <PageHero eyebrow="COMMERCIAL CLEANING · CALIFORNIA" title="A clean place" accent="to do business." copy="A well-cared-for workplace makes a strong first impression. Tell us about your business space and the cleaning support you’re looking for." image={photoIds.commercialHero} alt="Illustrative modern workplace with clean desks and natural light" />
    <section className="inner-section inner-section-tint"><div className="inner-container"><SectionHeading label="FOR YOUR WORKPLACE" title="Tell us what your space needs." text="Every workplace is different. Share the type of space, approximate size, priorities, and preferred timing. The team will review the details with you before discussing scope or an estimate." /><div className="service-spotlight-grid"><article className="service-spotlight"><span className="spotlight-number">01</span><Building2/><h3>Business spaces</h3><p>Describe your workplace and the areas you would like the team to consider.</p></article><article className="service-spotlight spotlight-featured"><span className="spotlight-number">02</span><Sparkles/><h3>Shared environments</h3><p>Share what matters to the people who use the space and any schedule preferences.</p></article><article className="service-spotlight"><span className="spotlight-number">03</span><ClipboardCheck/><h3>A scope to discuss</h3><p>Service details are reviewed with you so the requested work is clear before moving forward.</p></article></div></div></section>
    <section className="inner-section"><div className="inner-container"><SectionHeading label="A SIMPLE START" title="From inquiry to next steps." text="A quote or appointment request starts a conversation. Requested dates are not confirmed until the team follows up." /><div className="inner-steps"><Step number="01" icon={<MessageCircle/>} title="Share the details" text="Tell us about the location, space, and cleaning needs."/><Step number="02" icon={<ClipboardCheck/>} title="Team review" text="PROMADE GROUP will review the request and contact you."/><Step number="03" icon={<CalendarDays/>} title="Discuss timing" text="We’ll discuss the scope, estimate, and availability with you."/></div></div></section>
  </main>
}

function ResidentialPage() {
  return <main className="inner-page residential-page">
    <PageHero eyebrow="RESIDENTIAL CLEANING · CALIFORNIA" title="A little more" accent="room to relax." copy="Home is personal. Tell us about your space, the details that matter to you, and when you’d prefer service. The team will review your request and follow up." image={photoIds.residentialHero} alt="Illustrative image of a warm, light-filled home interior" index="02" />
    <section className="inner-section"><div className="inner-container residential-intro"><div className="residential-image"><img src={photo(photoIds.residentialDetail, 1100)} alt="Illustrative calm and bright residential interior" loading="lazy"/><span className="illustrative-pill"><Sparkles size={13}/> Illustrative image</span></div><div className="residential-copy"><div className="eyebrow"><span/>A THOUGHTFUL APPROACH</div><h2>Your home.<br/><em>Your priorities.</em></h2><p>Tell us which areas you want to discuss, what matters most to your household, and any preferences you would like considered. The team will confirm the service scope with you before preparing a quote.</p><a href={quoteHref} className="under-link">Share your home details <ArrowRight size={16}/></a></div></div></section>
    <section className="inner-section inner-section-tint"><div className="inner-container"><SectionHeading label="PLAN AROUND YOUR ROUTINE" title="A request that fits your needs." text="The more you can share, the easier it is for the team to understand what you have in mind."/><div className="home-needs-grid"><article><span>01 / THE SPACE</span><h3>Property details</h3><p>Include the address, ZIP code, property type, and approximate size.</p></article><article><span>02 / YOUR PRIORITIES</span><h3>What you need</h3><p>Describe your cleaning needs and any preferences you want reviewed.</p></article><article><span>03 / YOUR TIMING</span><h3>Preferred schedule</h3><p>Share the dates and times that work for you. The team will confirm availability.</p></article></div></div></section>
  </main>
}

function WorkPage() {
  const [filter, setFilter] = useState<GalleryCategory>('All spaces')
  return <main className="inner-page work-page">
    <section className="work-page-intro"><div className="eyebrow"><span/>A VISUAL GUIDE · ILLUSTRATIVE PHOTOGRAPHY</div><h1>Spaces worth<br/><em>caring for.</em></h1><p>Browse examples of the kinds of residential and commercial spaces visitors may ask about. These are illustrative photos, not PROMADE GROUP projects or photos of our team.</p><div className="inner-hero-actions"><a className="button button-orange" href={quoteHref}>Tell us about your space <ArrowRight size={17}/></a></div></section>
    <section className="inner-section inner-gallery-section"><div className="inner-container"><div className="gallery-heading"><div><div className="eyebrow"><span/>EXAMPLE SPACES</div><h2>Ideas for the conversation.</h2></div><p>When approved company project photos are available, this gallery can be updated to show them.</p></div><div className="gallery-filters" aria-label="Filter illustrative photos">{(['All spaces', 'Commercial', 'Residential'] as const).map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><div className="gallery-grid">{illustrativeGallery.filter((item) => filter === 'All spaces' || item.category === filter).map((item, index) => <figure className={`gallery-item gallery-item-${index+1}`} key={item.id}><div><img src={photo(item.image, 1100)} alt={item.alt} loading="lazy"/><span className="illustrative-pill"><Sparkles size={13}/>Illustrative · not a company project</span></div><figcaption><span>{item.category} · EXAMPLE SPACE</span><strong>{item.title}</strong></figcaption></figure>)}</div></div></section>
  </main>
}

function AboutPage() {
  return <main className="inner-page about-page">
    <PageHero eyebrow="ABOUT PROMADE GROUP" title="Professional care." accent="A personal approach." copy="PROMADE GROUP welcomes residential and commercial cleaning inquiries across California. Every conversation starts with understanding the space and what matters to you." image={photoIds.aboutOffice} alt="Illustrative image of a thoughtfully arranged office interior" index="04" />
    <section className="inner-section"><div className="inner-container about-values"><div className="about-values-title"><div className="eyebrow"><span/>HOW WE BEGIN</div><h2>Clear details.<br/><em>Clear next steps.</em></h2></div><div className="about-values-list"><article><span>01</span><div><h3>We listen first</h3><p>Tell us about your home or business, the areas you want considered, and your priorities.</p></div></article><article><span>02</span><div><h3>We review the request</h3><p>The team will review the information and follow up to clarify the requested scope.</p></div></article><article><span>03</span><div><h3>We discuss what’s next</h3><p>Estimate, timing, and availability are discussed directly with you before anything is confirmed.</p></div></article></div></div></section>
  </main>
}

function ReviewsPage() {
  return <main className="inner-page reviews-page">
    <section className="reviews-hero"><div className="eyebrow"><span/>CUSTOMER FEEDBACK</div><h1>Every experience<br/><em>has a story.</em></h1><p>We value the opportunity to hear from our customers. This page is ready for genuine feedback when PROMADE GROUP has permission to share it.</p><div className="review-status"><span><CheckCircle2 size={17}/></span><div><strong>Only verified, approved feedback</strong><small>No placeholder ratings or testimonials are shown.</small></div></div></section>
    <section className="inner-section"><div className="inner-container review-contact"><div><div className="eyebrow"><span/>HAVE A QUESTION?</div><h2>We’d be glad<br/>to hear from you.</h2><p>Contact PROMADE GROUP directly with questions about residential or commercial cleaning inquiries.</p></div><a className="review-contact-card" href="mailto:promadegroup1@gmail.com"><span><MessageCircle size={20}/></span><small>EMAIL THE TEAM</small><strong>promadegroup1@gmail.com</strong><ArrowUpRight/></a></div></section>
  </main>
}

function AreasPage() {
  return <main className="inner-page areas-page">
    <PageHero eyebrow="SERVICE AREAS · CALIFORNIA, USA" title="Local service." accent="Personal follow-up." copy="PROMADE GROUP welcomes residential and commercial cleaning inquiries from across California. Share your ZIP code and the team can confirm whether service is available in your area." image={photoIds.californiaSkyline} alt="Illustrative California city skyline in daylight" index="06" />
    <section className="inner-section"><div className="inner-container area-feature"><div className="area-pin"><MapPin size={26}/></div><div><div className="eyebrow"><span/>CHECK YOUR LOCATION</div><h2>Start with your ZIP code.</h2><p>Service coverage can vary by location. Include your ZIP code and whether you need residential or commercial cleaning so the team can review your inquiry.</p><a className="button button-orange" href={quoteHref}>Ask about your area <ArrowRight size={16}/></a></div><aside className="area-phone"><span>Prefer to talk?</span><strong>Call PROMADE GROUP</strong><a href="tel:+13235730782">+1 (323) 573-0782 <ArrowUpRight size={15}/></a></aside></div></section>
  </main>
}

function NotFoundPage({ Header, Footer }: PageProps) {
  return <><Header/><main className="not-found"><div className="eyebrow"><span/>PROMADE GROUP · CALIFORNIA</div><h1>This page isn’t here.</h1><p>Use the navigation to explore our cleaning information or return to the homepage.</p><a href="/" className="button button-orange">Go to homepage <ArrowRight size={17}/></a></main><Footer navigate={(hash) => { window.location.href = `/${hash}` }}/></>
}

export function SitePage({ path, Header, Footer }: PageProps & { path: string }) {
  const normalized = path.replace(/\/$/, '') || '/'
  if (!informationalPageMeta[normalized]) return <NotFoundPage Header={Header} Footer={Footer}/>
  const Page = normalized === '/commercial-cleaning' ? CommercialPage : normalized === '/residential-cleaning' ? ResidentialPage : normalized === '/our-work' ? WorkPage : normalized === '/about' ? AboutPage : normalized === '/reviews' ? ReviewsPage : AreasPage
  return <><Header/><Page/><ClosingCta/><Footer navigate={(hash) => { window.location.href = `/${hash}` }}/></>
}

export function getPageMeta(path: string) {
  return informationalPageMeta[path.replace(/\/$/, '') || '/']
}

