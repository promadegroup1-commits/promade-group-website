import { useState, type ComponentType, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, Home, MapPin, Phone, Sparkles } from 'lucide-react'
import { illustrativeGallery, informationalPageMeta, photoIds } from './site-content'

type PageProps = { Header: ComponentType; Footer: ComponentType<{ navigate: (hash: string) => void }> }
type GalleryCategory = 'All spaces' | 'Commercial' | 'Residential'

const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const quoteHref = '/#request'
const appointmentHref = '/#appointment'

function PageHero({ eyebrow, title, accent, copy, image, alt }: { eyebrow: string; title: string; accent: string; copy: string; image: string; alt: string }) {
  return <section className="inner-hero"><div className="inner-hero-copy"><div className="eyebrow"><span />{eyebrow}</div><h1>{title}<br /><em>{accent}</em></h1><p>{copy}</p><div className="inner-hero-actions"><a className="button button-orange" href={quoteHref}>Get a quote <ArrowRight size={17} /></a><a className="button button-outline" href={appointmentHref}>Request an appointment <ArrowUpRight size={16} /></a></div></div><div className="inner-hero-image"><img src={photo(image, 1500)} alt={alt} /><span className="image-caption">Illustrative photography</span></div></section>
}

function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return <div className="inner-intro"><div className="eyebrow"><span />{label}</div><div><h2>{title}</h2><p>{text}</p></div></div>
}

function ImageCard({ image, alt, title, text, icon }: { image: string; alt: string; title: string; text: string; icon: ReactNode }) {
  return <article className="inner-card"><div className="inner-card-image"><img src={photo(image, 850)} alt={alt} loading="lazy" /><span className="illustrative-pill"><Sparkles size={13} /> Illustrative image</span></div><div className="inner-card-copy"><span className="inner-card-icon">{icon}</span><h3>{title}</h3><p>{text}</p></div></article>
}

function ClosingCta() {
  return <section className="inner-cta"><div><div className="eyebrow eyebrow-light"><span /> START A CONVERSATION</div><h2>Tell us about the space<br />you want to care for.</h2><p>Share a few details and PROMADE GROUP will review your request.</p></div><div className="inner-hero-actions"><a className="button button-orange" href={quoteHref}>Get a quote <ArrowRight size={17} /></a><a className="button button-glass" href={appointmentHref}>Request an appointment <ArrowUpRight size={16} /></a></div></section>
}

function CommercialPage() {
  return <main className="inner-page">
    <PageHero eyebrow="COMMERCIAL CLEANING · CALIFORNIA" title="A clean place" accent="to do business." copy="Professional cleaning conversations for offices, workplaces, and commercial spaces. Tell us what your business needs and we’ll review the details together." image={photoIds.commercialHero} alt="Illustrative modern workplace with clean desks and natural light" />
    <section className="inner-section"><PageIntro label="COMMERCIAL CLEANING" title="Care shaped around your workplace." text="Every workplace is different. Share the kind of space, its size, and the cleaning support you have in mind. Service details and scope are reviewed with you before an estimate is prepared." /><div className="inner-card-grid"><ImageCard image={photoIds.commercialWorkspace} alt="Illustrative image of an open-plan office" title="Office and workspaces" text="Let us know about the areas your team uses and what you would like considered." icon={<Building2 size={19} />} /><ImageCard image={photoIds.sharedOffice} alt="Illustrative image of a welcoming shared office" title="Shared business spaces" text="Describe the shared areas, schedule preferences, and priorities for your business." icon={<Sparkles size={19} />} /><ImageCard image={photoIds.commercialHero} alt="Illustrative image of a commercial interior" title="A plan to discuss" text="We’ll review your request and talk through an approach that fits the space and requested scope." icon={<CheckCircle2 size={19} />} /></div></section>
    <section className="inner-band"><div className="eyebrow"><span /> HOW TO GET STARTED</div><h2>A clear first step.</h2><div className="process-grid"><article><span>01</span><h3>Tell us about the space</h3><p>Share the location, approximate size, and cleaning needs in your request.</p></article><article><span>02</span><h3>We review the details</h3><p>PROMADE GROUP will review the information and follow up to discuss the request.</p></article><article><span>03</span><h3>Plan the next step</h3><p>Scope, estimate, and timing are discussed with you before anything is confirmed.</p></article></div></section>
  </main>
}

function ResidentialPage() {
  return <main className="inner-page">
    <PageHero eyebrow="RESIDENTIAL CLEANING · CALIFORNIA" title="A little more" accent="room to relax." copy="Professional cleaning conversations for the place you call home. Tell us about your space, priorities, and preferred timing so the team can review your request." image={photoIds.residentialHero} alt="Illustrative image of a warm, light-filled home interior" />
    <section className="inner-section"><PageIntro label="RESIDENTIAL CLEANING" title="A thoughtful approach for home." text="Homes and routines are personal. Let us know what you would like help with, the approximate size of your home, and any details that matter to you. The team will review the request and confirm the service scope with you." /><div className="inner-card-grid"><ImageCard image={photoIds.residentialHero} alt="Illustrative image of a welcoming living room" title="Your home, your priorities" text="Describe the rooms or areas you want to discuss and what matters most to your household." icon={<Home size={19} />} /><ImageCard image={photoIds.residentialDetail} alt="Illustrative image of a calm, tidy residential interior" title="A schedule that works for you" text="Share your preferred timing and frequency. Requested dates are reviewed, not automatically confirmed." icon={<CheckCircle2 size={19} />} /><ImageCard image={photoIds.residentialHome} alt="Illustrative image of a bright home interior" title="Details reviewed together" text="The team will discuss your needs and the proposed scope before preparing a quote." icon={<Sparkles size={19} />} /></div></section>
    <section className="inner-band"><div className="eyebrow"><span /> YOUR REQUEST</div><h2>What to have ready.</h2><div className="process-grid"><article><span>01</span><h3>Property details</h3><p>Address, ZIP code, property type, and approximate size help the team understand the space.</p></article><article><span>02</span><h3>What you need</h3><p>Share the cleaning needs and any preferences you would like the team to review.</p></article><article><span>03</span><h3>Preferred timing</h3><p>Send dates and times that work for you. The team will contact you about availability.</p></article></div></section>
  </main>
}

function WorkPage() {
  const [filter, setFilter] = useState<GalleryCategory>('All spaces')
  return <main className="inner-page">
    <PageHero eyebrow="OUR WORK · ILLUSTRATIVE SPACES" title="A closer look at" accent="clean, cared-for spaces." copy="These temporary images help illustrate the kinds of homes and workplaces visitors may ask about. They are not PROMADE GROUP projects or photographs of our team." image={photoIds.commercialWorkspace} alt="Illustrative image of a bright shared office" />
    <section className="inner-section"><PageIntro label="ILLUSTRATIVE GALLERY" title="Ideas for spaces we can discuss." text="This gallery uses illustrative photography only. We’ll replace it with real PROMADE GROUP project photos when they are available and approved." /><div className="gallery-filters" aria-label="Filter illustrative photos">{(['All spaces', 'Commercial', 'Residential'] as const).map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><div className="gallery-grid">{illustrativeGallery.filter((item) => filter === 'All spaces' || item.category === filter).map((item) => <figure className="gallery-item" key={item.id}><div><img src={photo(item.image, 1000)} alt={item.alt} loading="lazy" /><span className="illustrative-pill"><Sparkles size={13} /> Illustrative · not a company project</span></div><figcaption><span>{item.category} · Example space</span><strong>{item.title}</strong></figcaption></figure>)}</div></section>
  </main>
}

function AboutPage() {
  return <main className="inner-page">
    <PageHero eyebrow="ABOUT PROMADE GROUP" title="Professional care." accent="Personal attention." copy="PROMADE GROUP welcomes residential and commercial cleaning inquiries across California. We start by listening to what the space needs and discussing the details with you." image={photoIds.aboutOffice} alt="Illustrative image of a thoughtfully arranged office interior" />
    <section className="inner-section"><PageIntro label="OUR APPROACH" title="Start with a good conversation." text="No two spaces or requests are exactly alike. We invite you to share the details, priorities, and timing you have in mind so the team can review what is needed." /><div className="values-grid"><article><CheckCircle2/><h3>Clear communication</h3><p>We review the request and follow up to discuss the details.</p></article><article><Sparkles/><h3>Attention to your space</h3><p>Your description helps the team understand what you want considered.</p></article><article><MapPin/><h3>California inquiries</h3><p>Tell us your ZIP code so the team can confirm whether service is available in your area.</p></article></div></section>
  </main>
}

function ReviewsPage() {
  return <main className="inner-page">
    <PageHero eyebrow="CUSTOMER FEEDBACK" title="Your experience" accent="matters to us." copy="We value the opportunity to hear from customers. Verified reviews and approved testimonials will be shared here when they are available." image={photoIds.residentialDetail} alt="Illustrative image of a clean, bright interior" />
    <section className="inner-section reviews-empty"><PageIntro label="REVIEWS AND TESTIMONIALS" title="Customer feedback will appear here." text="PROMADE GROUP will add genuine customer feedback after receiving permission to share it. No placeholder ratings or testimonials are shown." /><div className="review-placeholder"><div className="review-mark"><Sparkles size={22} /></div><h3>Reviews coming soon</h3><p>We’re preparing this space for verified customer feedback.</p><a className="under-link" href="mailto:promadegroup1@gmail.com">Contact PROMADE GROUP <ArrowRight size={16} /></a></div><div className="google-review-note"><h3>Google reviews</h3><p>The Google Business Profile and review link have not been provided yet. Once available, this page can link directly to the verified profile.</p></div></section>
  </main>
}

function AreasPage() {
  return <main className="inner-page">
    <PageHero eyebrow="SERVICE AREAS" title="Serving customers" accent="across California." copy="PROMADE GROUP welcomes commercial and residential inquiries from across California. Share your ZIP code and the team can confirm availability for your area." image={photoIds.californiaSkyline} alt="Illustrative image of a California city skyline in daylight" />
    <section className="inner-section"><PageIntro label="CALIFORNIA, USA" title="Ask about your ZIP code." text="Service coverage can vary by location. Contact PROMADE GROUP with your ZIP code and the kind of space you need help with. No specific cities are listed until they are confirmed by the company." /><div className="area-contact-grid"><div className="area-contact-card"><MapPin size={23}/><h3>Share your location</h3><p>Include your ZIP code in a quote or appointment request so the team can review service availability.</p><a className="under-link" href={quoteHref}>Ask about your area <ArrowRight size={16}/></a></div><div className="area-contact-card"><Phone size={23}/><h3>Talk with the team</h3><p>Call or email if you have a question about your location or the request process.</p><a className="under-link" href="tel:+13235730782">+1 (323) 573-0782 <ArrowUpRight size={16}/></a></div></div></section>
  </main>
}

function NotFoundPage({ Header, Footer }: PageProps) {
  return <><Header /><main className="not-found"><div className="eyebrow"><span /> PROMADE GROUP · CALIFORNIA</div><h1>This page isn’t here.</h1><p>Use the navigation to explore our cleaning information or return to the homepage.</p><a href="/" className="button button-orange">Go to homepage <ArrowRight size={17}/></a></main><Footer navigate={(hash) => { window.location.href = `/${hash}` }} /></>
}

export function SitePage({ path, Header, Footer }: PageProps & { path: string }) {
  const normalized = path.replace(/\/$/, '') || '/'
  const meta = informationalPageMeta[normalized]
  if (!meta) return <NotFoundPage Header={Header} Footer={Footer} />
  const Page = normalized === '/commercial-cleaning' ? CommercialPage
    : normalized === '/residential-cleaning' ? ResidentialPage
    : normalized === '/our-work' ? WorkPage
    : normalized === '/about' ? AboutPage
    : normalized === '/reviews' ? ReviewsPage
    : AreasPage
  return <><Header /><Page /><ClosingCta /><Footer navigate={(hash) => { window.location.href = `/${hash}` }} /></>
}

export function getPageMeta(path: string) {
  return informationalPageMeta[path.replace(/\/$/, '') || '/']
}

