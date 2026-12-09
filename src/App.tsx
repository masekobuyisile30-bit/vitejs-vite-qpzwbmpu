import { useState, useEffect, useRef, type FormEvent, type ReactNode } from 'react'
import { Globe, Zap, TrendingUp, Layers, Shield, Server, CheckCircle, ArrowRight, ChevronDown, Mail, Phone, Play, Lock, MessageCircle, Bot } from 'lucide-react'
import { Navbar, Footer, Reveal } from './components/Layout'

type Page = 'home' | 'why-us' | 'services' | 'privacy'

/* ---------------------------------- DATA ---------------------------------- */

const headline = [
  { t: 'We' }, { t: 'build' }, { t: 'the' },
  { t: 'digital', g: true }, { t: 'engine', g: true },
  { t: 'behind' }, { t: 'your' }, { t: 'business.' },
]

const services: { icon: ReactNode; title: string; desc: string }[] = [
  { icon: <Globe size={22} />, title: 'Professional Websites', desc: 'We build high performance business websites designed to convert visitors into paying customers. Every site is mobile first and built to make your brand look credible.' },
  { icon: <Zap size={22} />, title: 'AI Automation', desc: 'We connect your tools and integrate smart AI assistants into your workflow. Bookings, follow ups, invoices, and WhatsApp chatbots all running silently in the background.' },
  { icon: <TrendingUp size={22} />, title: 'SEO & Growth', desc: 'We optimise your site so you get found on Google by the right people. Organic search traffic turned into predictable revenue.' },
  { icon: <Layers size={22} />, title: 'Marketing Assets', desc: 'Branded content and graphics that make your business look world class across every digital touchpoint.' },
  { icon: <Play size={22} />, title: 'Content Creation', desc: 'Social graphics, short form video editing, email newsletters, and blog posts that actually build your brand.' },
  { icon: <Shield size={22} />, title: 'Security & Maintenance', desc: 'SSL certificates, DDoS protection, daily backups, and ongoing updates to keep your site safe and fast.' },
  { icon: <Server size={22} />, title: 'Digital Strategy', desc: 'We map your goals, audience, and budget into a clear roadmap so you know exactly what to build and when.' },
]

const homeCards: { illo: 'web' | 'ai' | 'seo'; title: string; desc: string }[] = [
  { illo: 'web', title: 'Professional Websites', desc: 'A high performance website built to convert visitors into paying customers. We design mobile first, fast loading sites that make your business look credible and professional.' },
  { illo: 'ai', title: 'AI Automation', desc: 'We connect your tools and integrate smart AI assistants into your workflow. Bookings, follow ups, invoices, and chatbots running silently in the background.' },
  { illo: 'seo', title: 'SEO & Growth', desc: 'We optimise your site so you get found on Google by the right people. Organic search traffic turned into predictable revenue.' },
]

const flow = [
  { icon: <MessageCircle size={18} />, title: 'Enquiry', sim: '“Hi, I’d like a quote for a new website for my business.”' },
  { icon: <Server size={18} />, title: 'Received', sim: 'Enquiry logged and sent into the right workflow instantly.' },
  { icon: <Bot size={18} />, title: 'AI sorts it', sim: 'Category: New website  ·  Priority: High  ·  Language: English' },
  { icon: <Zap size={18} />, title: 'Action', sim: 'Team notified, follow up scheduled and a booking link prepared.' },
  { icon: <CheckCircle size={18} />, title: 'Reply', sim: '“Thanks! Here is a link to book a quick call with our team.”' },
]

const tiers = [
  { name: 'Launch', price: '3,500', monthly: '350', features: ['3 page custom website', 'Mobile responsive', 'Contact form', 'Basic SEO setup', 'Domain and hosting', '1 revision round'], popular: false },
  { name: 'Grow', price: '7,500', monthly: '650', features: ['Everything in Launch', '5 to 7 page website', 'Booking system or lead capture', 'WhatsApp integration', '3 professional emails', 'Google Business Profile'], popular: true },
  { name: 'Elevate', price: '14,000', monthly: '1,100', features: ['Everything in Grow', 'Unlimited pages', 'Custom AI chatbot', 'Advanced automation', 'Client portal', 'Analytics dashboard'], popular: false },
]

const faqs = [
  { q: 'How long does a website take to build?', a: 'Most projects kick off within 24 to 48 hours of our first conversation. A standard website takes 1 to 2 weeks to design, build, and launch. More complex systems with automation or AI take 2 to 4 weeks.' },
  { q: 'Do I own the website and domain?', a: 'Yes completely. Once the final payment is made, the website, domain, and all the code belong entirely to you. We do not hold your business hostage.' },
  { q: 'How does the payment structure work?', a: 'We require a full deposit upfront to secure your spot in our build queue and begin the design phase. This ensures we are fully committed to your project from day one. There are no surprise fees later.' },
  { q: 'What does the monthly fee actually cover?', a: 'The monthly fee covers cloud hosting, SSL security certificates, daily backups, minor content updates, and ongoing technical support. It ensures your site stays fast, secure, and online.' },
  { q: 'Are there any hidden costs?', a: 'No. We believe in transparent pricing. The once off build fee and the monthly hosting fee are exactly what you see on our pricing page.' },
  { q: 'Can I cancel the monthly plan?', a: 'Yes you can cancel your monthly hosting and maintenance plan at any time with 30 days notice. If you cancel, we will hand over all the website files to you.' },
]

const stats = [
  { k: 'stat1', pre: '', suf: '%', label: 'of South African small businesses have no real website', src: 'Watts Digital, 2026' },
  { k: 'stat2', pre: '', suf: '%', label: 'have no web presence at all, no site, no social page', src: 'Watts Digital, 2026' },
  { k: 'stat3', pre: '', suf: '%', label: 'of businesses in small towns are invisible online', src: 'Watts Digital, 2026' },
  { k: 'stat4', pre: '+', suf: '%', label: 'growth in online sales while traditional sales stay flat', src: 'SACCI, 2025' },
  { k: 'stat5', pre: '', suf: '%', label: 'of consumers look up a business online before deciding', src: 'Industry Data, 2026' },
  { k: 'stat6', pre: '<', suf: 'min', label: 'is all the time you have to win a customer online', src: 'BrightLocal, 2026' },
] as const

const story = [
  'For decades, South African businesses have been held hostage by a frustrating choice. Pay a massive corporate agency a fortune for a website that takes six months to build, or hire a freelancer who disappears halfway through the project leaving you with broken links and no support.',
  'We got tired of watching great local businesses suffer because of bad tech. We saw plumbers, doctors, and retailers doing incredible work, but losing out to competitors simply because their online presence looked cheap, outdated, or did not exist at all.',
  'That is why we built Dovlix Solutions.',
  'We are not a template factory. We are not a call center. We are a lean, specialized engineering team that builds the exact same high performance digital infrastructure used by enterprise companies, but tailored specifically for growing South African businesses.',
  'We believe that a website is not just a digital business card. It is an engine. It should be capturing leads while you sleep, automating your bookings, answering your customers questions, and actively growing your revenue.',
  'We do not just make things look good. We build systems that work. And we back them up with real, human support. If your business is ready to stop being invisible and start operating like a modern enterprise, you are in the right place.',
]

const privacy: { h: string; p: string; list?: [string | null, string][]; email?: boolean }[] = [
  { h: '1. Introduction', p: 'Dovlix Solutions respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights.' },
  {
    h: '2. The Data We Collect About You',
    p: 'Personal data means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:',
    list: [
      ['Identity Data', 'includes first name, last name, or similar identifier.'],
      ['Contact Data', 'includes email address and telephone numbers.'],
      ['Technical Data', 'includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.'],
      ['Usage Data', 'includes information about how you use our website, products and services.'],
    ],
  },
  {
    h: '3. How We Use Your Personal Data',
    p: 'We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:',
    list: [
      [null, 'Where we need to perform the contract we are about to enter into or have entered into with you.'],
      [null, 'Where it is necessary for our legitimate interests and your interests and fundamental rights do not override those interests.'],
      [null, 'Where we need to comply with a legal obligation.'],
    ],
  },
  { h: '4. Data Security', p: 'We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.' },
  { h: '5. Third Party Links and Integrations', p: 'This website may include links to third party websites, plug ins and applications, including WhatsApp and YouTube. Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third party websites and are not responsible for their privacy statements.' },
  { h: '6. Your Legal Rights', p: 'Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and to withdraw consent.' },
  { h: '7. Contact Us', p: 'If you have any questions about this privacy policy or our privacy practices, please contact us at: ', email: true },
]

/* ------------------------------ SMALL VISUALS ------------------------------ */

const Illo = ({ type }: { type: 'web' | 'ai' | 'seo' }) => {
  if (type === 'web') {
    return (
      <div className="h-28 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-3" aria-hidden="true">
        <div className="h-full rounded-lg bg-white border border-blue-100 p-2.5 flex flex-col gap-1.5 overflow-hidden">
          <div className="flex gap-1"><i className="w-1.5 h-1.5 rounded-full bg-slate-300" /><i className="w-1.5 h-1.5 rounded-full bg-slate-300" /><i className="w-1.5 h-1.5 rounded-full bg-slate-300" /></div>
          <div className="h-2.5 w-2/3 rounded bg-blue-200 shimmer" />
          <div className="h-1.5 w-full rounded bg-slate-100" />
          <div className="h-1.5 w-4/5 rounded bg-slate-100" />
          <div className="mt-auto h-3 w-12 rounded-full bg-blue-800" />
        </div>
      </div>
    )
  }
  if (type === 'ai') {
    return (
      <div className="h-28 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center gap-0" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center">
            <div className="relative w-9 h-9 rounded-full bg-white border border-blue-200 shadow-sm flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-blue-400/30 animate-ping" style={{ animationDelay: `${i * 500}ms`, animationDuration: '2.4s' }} />
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700" />
            </div>
            {i < 2 && <div className="w-8 sm:w-10 h-px bg-gradient-to-r from-blue-300 to-indigo-300" />}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="h-28 rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50 flex items-end justify-center gap-2 px-6 pb-4 pt-6" aria-hidden="true">
      {[40, 55, 48, 72, 90].map((h, i) => (
        <div key={i} className="w-5 rounded-t-md bg-gradient-to-t from-blue-800 to-blue-400 bar" style={{ height: `${h}%`, animationDelay: `${i * 180}ms` }} />
      ))}
    </div>
  )
}

const SkeletonPage = () => (
  <div className="p-4 md:p-5 space-y-3" aria-hidden="true">
    <div className="flex items-center justify-between">
      <div className="h-2.5 w-14 rounded bg-slate-800" />
      <div className="flex gap-2"><div className="h-1.5 w-8 rounded bg-slate-200" /><div className="h-1.5 w-8 rounded bg-slate-200" /><div className="h-1.5 w-8 rounded bg-slate-200" /></div>
    </div>
    <div className="rounded-xl bg-gradient-to-br from-blue-100 via-indigo-50 to-white p-4 md:p-6 space-y-2">
      <div className="h-3 md:h-4 w-3/4 rounded bg-slate-800/80" />
      <div className="h-3 md:h-4 w-1/2 rounded bg-blue-700/80" />
      <div className="h-1.5 w-2/3 rounded bg-slate-300 mt-3" />
      <div className="h-5 w-20 rounded-full bg-blue-800 mt-3" />
    </div>
    <div className="grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => <div key={i} className="h-12 md:h-16 rounded-lg bg-slate-100 shimmer" style={{ animationDelay: `${i * 300}ms` }} />)}
    </div>
  </div>
)

/* --------------------------------- APP ---------------------------------- */

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('idle')

  // PRELOADER STATE
  const [isLoading, setIsLoading] = useState(true)
  const [loadStep, setLoadStep] = useState(0)

  // HERO MAC ANIMATION STATE
  const [typedUrl, setTypedUrl] = useState('')
  const [showCards, setShowCards] = useState(false)
  const fullUrl = 'www.dovlix.com'

  // FAQ STATE
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // STATS ANIMATION STATE
  const [statsVisible, setStatsVisible] = useState(false)
  const [counts, setCounts] = useState<Record<string, number>>({ stat1: 0, stat2: 0, stat3: 0, stat4: 0, stat5: 0, stat6: 0 })
  const statsRef = useRef<HTMLDivElement>(null)

  // AUTOMATION WORKFLOW STATE
  const [flowStep, setFlowStep] = useState(0)
  const [flowVisible, setFlowVisible] = useState(false)
  const flowRef = useRef<HTMLDivElement>(null)

  // PRELOADER EFFECT
  useEffect(() => {
    if (loadStep < 6) {
      const timer = setTimeout(() => setLoadStep((prev) => prev + 1), 300)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => setIsLoading(false), 800)
      return () => clearTimeout(timer)
    }
  }, [loadStep])

  // SCROLL: navbar state + gentle parallax (CSS variable, no re-render)
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50)
        document.documentElement.style.setProperty('--sy', String(Math.min(window.scrollY, 1200)))
        ticking = false
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // MAC BROWSER ANIMATION SEQUENCE
  useEffect(() => {
    if (currentPage !== 'home' || isLoading) return
    setTypedUrl('')
    setShowCards(false)
    let i = 0
    let revealTimer: ReturnType<typeof setTimeout> | undefined
    const typingInterval = setInterval(() => {
      setTypedUrl(fullUrl.slice(0, i + 1))
      i++
      if (i === fullUrl.length) {
        clearInterval(typingInterval)
        revealTimer = setTimeout(() => setShowCards(true), 800)
      }
    }, 150)
    return () => {
      clearInterval(typingInterval)
      if (revealTimer) clearTimeout(revealTimer)
    }
  }, [currentPage, isLoading])

  // SCROLL TRIGGER FOR STATS
  useEffect(() => {
    if (currentPage !== 'why-us') return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
      { threshold: 0.2 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [currentPage])

  // NUMBER COUNTING LOGIC
  useEffect(() => {
    if (!statsVisible) return
    let c1 = 0, c2 = 0, c3 = 0, c4 = 0, c5 = 0, c6 = 0
    const interval = setInterval(() => {
      let done = true
      if (c1 < 42.9) { c1 = Math.min(c1 + 1, 42.9); done = false }
      if (c2 < 39.7) { c2 = Math.min(c2 + 1, 39.7); done = false }
      if (c3 < 59.4) { c3 = Math.min(c3 + 1, 59.4); done = false }
      if (c4 < 15) { c4 += 1; done = false }
      if (c5 < 82) { c5 += 1; done = false }
      if (c6 < 30) { c6 += 2; done = false }
      setCounts({ stat1: parseFloat(c1.toFixed(1)), stat2: parseFloat(c2.toFixed(1)), stat3: parseFloat(c3.toFixed(1)), stat4: c4, stat5: c5, stat6: c6 })
      if (done) clearInterval(interval)
    }, 40)
    return () => clearInterval(interval)
  }, [statsVisible])

  // WORKFLOW: only animate while on screen
  useEffect(() => {
    if (currentPage !== 'home' || isLoading) return
    const el = flowRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setFlowVisible(entry.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [currentPage, isLoading])

  useEffect(() => {
    if (!flowVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlowStep(flow.length - 1)
      return
    }
    const t = setInterval(() => setFlowStep((s) => (s + 1) % flow.length), 2600)
    return () => clearInterval(t)
  }, [flowVisible])

  // SCROLL TO TOP NAVIGATION
  const navigateTo = (page: Page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToPricing = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home')
      setTimeout(() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }), 150)
    } else {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home')
      setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 150)
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormStatus('sending')
    const formPayload = new FormData()
    formPayload.append('access_key', 'd7491172-e669-4746-8755-8ed0e4eb5c61')
    formPayload.append('name', formData.name)
    formPayload.append('email', formData.email)
    formPayload.append('message', formData.message)
    formPayload.append('subject', 'New Dovlix Enquiry')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formPayload })
      const data = await response.json()
      if (data.success) {
        setFormStatus('sent')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setFormStatus('idle'), 5000)
      } else {
        setFormStatus('idle')
      }
    } catch {
      setFormStatus('idle')
    }
  }

  const letters = ['D', 'O', 'V', 'L', 'I', 'X']

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex gap-2 text-5xl md:text-7xl font-semibold tracking-tight">
          {letters.map((char, i) => (
            <span key={i} className={`transition-all duration-500 ease-out ${i < loadStep ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className={i < 3 ? 'text-slate-900' : 'text-blue-800'}>{char}</span>
            </span>
          ))}
        </div>
      </div>
    )
  }

  const inputCls = 'w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-base outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all'

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden" style={{ fontFamily: 'Inter, system-ui, sans-serif', scrollBehavior: 'smooth' }}>

      <style>{`
        .page-transition { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .scroll-reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-reveal.visible { opacity: 1; transform: translateY(0); }

        .reveal { opacity: 0; transform: translateY(24px); filter: blur(6px); transition: opacity .9s cubic-bezier(.16,1,.3,1), transform .9s cubic-bezier(.16,1,.3,1), filter .9s cubic-bezier(.16,1,.3,1); }
        .reveal.is-in { opacity: 1; transform: none; filter: none; }

        .word { display: inline-block; opacity: 0; transform: translateY(.6em); filter: blur(8px); animation: wordIn .9s cubic-bezier(.16,1,.3,1) forwards; }
        @keyframes wordIn { to { opacity: 1; transform: none; filter: none; } }
        .fade-up { opacity: 0; transform: translateY(16px); animation: fadeUp .9s cubic-bezier(.16,1,.3,1) forwards; }
        @keyframes fadeUp { to { opacity: 1; transform: none; } }

        .parallax { transform: translate3d(0, calc(var(--sy, 0) * -0.06px), 0); will-change: transform; }
        .blob { position: absolute; border-radius: 9999px; filter: blur(55px); will-change: transform; animation: drift 18s ease-in-out infinite alternate; }
        @media (min-width: 768px) { .blob { filter: blur(80px); } }
        @keyframes drift { 0% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(40px,-30px,0) scale(1.08); } 100% { transform: translate3d(-30px,30px,0) scale(.95); } }
        .floaty { animation: floaty 7s ease-in-out infinite; }
        @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .contour { animation: contour 40s ease-in-out infinite alternate; }
        @keyframes contour { to { transform: translate3d(-24px, 18px, 0) scale(1.04); } }
        .shimmer { background-image: linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent); background-size: 200% 100%; animation: shimmer 2.6s linear infinite; }
        @keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
        .bar { transform-origin: bottom; animation: grow 3s ease-in-out infinite; }
        @keyframes grow { 0%,100% { transform: scaleY(.6); } 50% { transform: scaleY(1); } }
        .sheen { background: linear-gradient(120deg, #1e40af, #3b82f6 55%, #818cf8); -webkit-background-clip: text; background-clip: text; color: transparent; }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
          .reveal, .word, .fade-up, .scroll-reveal { opacity: 1 !important; transform: none !important; filter: none !important; }
          .parallax { transform: none !important; }
        }
      `}</style>

      <a href="https://wa.me/27715530427" target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-[100] bg-[#25D366] p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>

      <Navbar currentPage={currentPage} setCurrentPage={navigateTo} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} scrollToContact={scrollToContact} scrollToPricing={scrollToPricing} />

      {/* ================================ HOME ================================ */}
      {currentPage === 'home' && (
        <div className="page-transition">

          {/* HERO */}
          <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-16 bg-gradient-to-b from-blue-50/60 via-white to-white">
            <div className="parallax absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="blob -top-24 -left-24 w-72 h-72 md:w-[28rem] md:h-[28rem] bg-blue-300/40" />
              <div className="blob -top-10 -right-24 w-64 h-64 md:w-[26rem] md:h-[26rem] bg-indigo-300/30" style={{ animationDelay: '-6s' }} />
              <div className="blob hidden md:block top-[45%] left-1/3 w-[22rem] h-[22rem] bg-violet-200/40" style={{ animationDelay: '-11s' }} />
            </div>
            <svg className="contour absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g fill="none" stroke="#a5c0f5" strokeWidth="1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <ellipse key={i} cx="400" cy="300" rx={120 + i * 52} ry={70 + i * 34} transform={`rotate(${-12 + i * 2} 400 300)`} />
                ))}
              </g>
            </svg>

            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full">
              <button onClick={() => navigateTo('why-us')} className="fade-up inline-flex items-center gap-3 bg-white/90 border border-slate-200 rounded-full px-5 py-2.5 text-xs font-medium text-slate-600 mb-8 md:mb-10 shadow-sm hover:shadow-md transition-all">
                <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span></span>
                Dovlix Systems Online <ArrowRight size={14} className="text-slate-400" />
              </button>

              <h1 className="text-[2.5rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl font-light text-slate-900 tracking-tight mb-6 md:mb-8" aria-label="We build the digital engine behind your business.">
                {headline.map((w, i) => (
                  <span key={i} aria-hidden="true" className={`word mr-[0.25em] ${w.g ? 'sheen font-normal' : ''}`} style={{ animationDelay: `${150 + i * 90}ms` }}>{w.t}</span>
                ))}
              </h1>
              <p className="fade-up text-base sm:text-lg md:text-xl text-slate-500 mb-8 md:mb-10 max-w-2xl mx-auto font-light" style={{ animationDelay: '950ms' }}>
                Premium websites, AI automation, and digital infrastructure engineered for South African businesses ready to grow.
              </p>

              <div className="fade-up flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 md:mb-14" style={{ animationDelay: '1100ms' }}>
                <button onClick={() => navigateTo('services')} className="w-full sm:w-auto bg-gradient-to-r from-blue-900 to-blue-700 text-white px-8 py-4 rounded-full text-base font-medium shadow-lg shadow-blue-900/20 hover:-translate-y-1 active:scale-95 transition-all">Explore Services</button>
                <a href="https://wa.me/27715530427" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white/90 border border-slate-200 text-slate-700 px-8 py-4 rounded-full text-base font-medium hover:-translate-y-1 active:scale-95 transition-all">WhatsApp Us</a>
              </div>

              {/* Browser mockup with floating interface chips */}
              <div className="fade-up relative w-full max-w-2xl mx-auto" style={{ animationDelay: '1250ms' }}>
                <div className="hidden lg:flex floaty absolute -left-32 top-20 z-20 items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-xl text-left">
                  <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center"><MessageCircle size={16} /></span>
                  <div><p className="text-xs font-semibold text-slate-800">New enquiry</p><p className="text-[11px] text-slate-400">Routed automatically</p></div>
                </div>
                <div className="hidden lg:flex floaty absolute -right-32 bottom-16 z-20 items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-xl text-left" style={{ animationDelay: '-3.5s' }}>
                  <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center"><CheckCircle size={16} /></span>
                  <div><p className="text-xs font-semibold text-slate-800">Lead captured</p><p className="text-[11px] text-slate-400">Reply sent</p></div>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-blue-300/40 border border-slate-200 bg-white">
                  <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                    <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-amber-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
                    <div className="flex-1 ml-3 bg-white rounded-md border border-slate-200 px-3 py-1.5 flex items-center gap-2 min-w-0">
                      <Lock size={12} className="text-green-500 shrink-0" /><span className="text-xs text-slate-600 font-mono truncate">{typedUrl}<span className="animate-pulse">|</span></span>
                    </div>
                  </div>
                  <div className="bg-slate-50 min-h-[220px] md:h-[240px] flex items-center justify-center relative overflow-hidden">
                    {!showCards ? (
                      <div className="text-slate-400 flex flex-col items-center gap-3"><div className="w-6 h-6 border-2 border-blue-800 border-t-transparent rounded-full animate-spin"></div><span className="text-xs font-light">Connecting...</span></div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 p-5 md:px-6 w-full fade-up">
                        {[{ i: <Globe size={16} />, t: 'Websites' }, { i: <Bot size={16} />, t: 'Automation' }, { i: <TrendingUp size={16} />, t: 'SEO & Growth' }].map((c) => (
                          <div key={c.t} className="flex-1 bg-white border border-blue-100 shadow-sm rounded-xl p-3 sm:p-4 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                            <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2 text-blue-800">{c.i}</div>
                            <p className="text-xs font-semibold text-slate-800">{c.t}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* WHO IS DOVLIX */}
          <section className="py-20 md:py-28 bg-white">
            <Reveal className="mx-auto max-w-3xl px-6 text-center">
              <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight mb-6">Who is Dovlix?</h2>
              <p className="text-slate-500 text-base md:text-lg font-light leading-relaxed mb-8">We are a South African digital agency that builds the digital engine behind your business. We do not just make things look good. We build systems that work. Every project is engineered to save you time, bring in more clients, and run smoothly without constant attention from you.</p>
              <button onClick={() => navigateTo('why-us')} className="inline-flex items-center gap-2 text-blue-800 font-medium hover:gap-3 transition-all">Read our full story <ArrowRight size={16} /></button>
            </Reveal>
          </section>

          {/* SERVICES */}
          <section className="py-20 md:py-28 bg-slate-50">
            <div className="mx-auto max-w-7xl px-6">
              <Reveal className="text-center mb-12 md:mb-16">
                <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-3">Services</p>
                <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight">What We Build For You</h2>
              </Reveal>
              <div className="grid md:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto">
                {homeCards.map((c, i) => (
                  <Reveal key={c.title} delay={i * 120}>
                    <div className="group h-full bg-white rounded-3xl p-6 md:p-7 shadow-sm ring-1 ring-slate-200/70 hover:-translate-y-2 hover:shadow-xl hover:ring-blue-200 transition-all duration-500">
                      <Illo type={c.illo} />
                      <h3 className="text-xl font-medium text-slate-900 mt-6 mb-3">{c.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-5">{c.desc}</p>
                      <button onClick={scrollToContact} className="inline-flex items-center gap-2 text-sm font-medium text-blue-800 group-hover:gap-3 transition-all">Enquire <ArrowRight size={14} /></button>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="text-center mt-10">
                <button onClick={() => navigateTo('services')} className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-6 py-3 rounded-full text-sm font-medium hover:border-blue-300 hover:text-blue-800 transition-all">View all services <ArrowRight size={14} /></button>
              </Reveal>
            </div>
          </section>

          {/* AI AUTOMATION WORKFLOW (simulated) */}
          <section ref={flowRef} className="relative overflow-hidden py-20 md:py-28 bg-white">
            <div className="blob -right-32 top-10 w-72 h-72 md:w-[26rem] md:h-[26rem] bg-indigo-200/30 pointer-events-none" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-6">
              <Reveal className="text-center mb-10 md:mb-14">
                <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-3">AI Automation</p>
                <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight mb-4">From enquiry to reply, <span className="sheen font-normal">automatically</span></h2>
                <p className="text-slate-500 font-light max-w-xl mx-auto">A simulated example of how an automated workflow handles a customer enquiry.</p>
              </Reveal>

              <div className="h-1 rounded-full bg-slate-200 overflow-hidden mb-6" aria-hidden="true">
                <div className="h-full bg-gradient-to-r from-blue-800 via-blue-500 to-indigo-400 transition-all duration-700 ease-out" style={{ width: `${((flowStep + 1) / flow.length) * 100}%` }} />
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
                {flow.map((s, i) => {
                  const active = i === flowStep
                  const done = i < flowStep
                  return (
                    <button key={s.title} onClick={() => setFlowStep(i)} aria-pressed={active} className={`text-left rounded-2xl p-4 transition-all duration-500 ${active ? 'bg-white shadow-xl shadow-blue-200/50 ring-2 ring-blue-300 md:-translate-y-2' : 'bg-white/70 ring-1 ring-slate-200 opacity-80 hover:opacity-100'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${active || done ? 'bg-gradient-to-br from-blue-800 to-blue-500 text-white' : 'bg-slate-100 text-slate-400'}`}>{s.icon}</span>
                        <span className="text-[11px] text-slate-400 font-medium">0{i + 1}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 mb-1">{s.title}</p>
                      <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        {active ? (<><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span></span>Processing</>) : done ? (<><CheckCircle size={11} className="text-blue-700" />Done</>) : 'Waiting'}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 md:mt-8 max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-4 md:p-6">
                <div key={flowStep} className="fade-up bg-white rounded-2xl p-4 md:p-5 shadow-sm flex items-start gap-3 md:gap-4">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center">{flow[flowStep].icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{flow[flowStep].title}</p>
                    <p className="text-sm md:text-base text-slate-700 font-light leading-relaxed">{flow[flowStep].sim}</p>
                  </div>
                </div>
                <p className="text-center text-[11px] text-slate-400 mt-3">Simulated for illustration</p>
              </div>
            </div>
          </section>

          {/* WEBSITE DEVELOPMENT SHOWCASE */}
          <section className="py-20 md:py-28 bg-slate-50 overflow-hidden">
            <div className="mx-auto max-w-6xl px-6">
              <Reveal className="text-center mb-12 md:mb-16">
                <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-3">Websites</p>
                <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight mb-4">Built to look credible and convert</h2>
                <div className="flex flex-wrap justify-center gap-2 mt-5">
                  {['Mobile first', 'Fast loading', 'Built to convert'].map((t) => (
                    <span key={t} className="text-xs text-slate-600 bg-white ring-1 ring-slate-200 rounded-full px-4 py-1.5">{t}</span>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <div className="relative mx-auto max-w-4xl h-[270px] sm:h-[360px] md:h-[440px]">
                  <div className="absolute left-0 top-0 w-[90%] md:w-[80%]" style={{ transform: 'perspective(1400px) rotateY(-5deg) rotateX(2deg)' }}>
                    <div className="floaty rounded-2xl bg-white shadow-2xl shadow-blue-300/40 ring-1 ring-slate-200 overflow-hidden" style={{ animationDuration: '9s' }}>
                      <div className="bg-slate-100 px-4 py-2.5 flex items-center gap-1.5 border-b border-slate-200">
                        <i className="w-2.5 h-2.5 rounded-full bg-red-300" /><i className="w-2.5 h-2.5 rounded-full bg-amber-300" /><i className="w-2.5 h-2.5 rounded-full bg-green-300" />
                        <span className="ml-3 flex-1 h-4 rounded bg-white" />
                      </div>
                      <SkeletonPage />
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 w-[36%] sm:w-[30%] md:w-[24%]" style={{ transform: 'perspective(1400px) rotateY(-8deg)' }}>
                    <div className="floaty rounded-[1.4rem] md:rounded-[1.8rem] bg-white border-[5px] border-slate-900 shadow-2xl overflow-hidden" style={{ animationDelay: '-3s', animationDuration: '8s' }}>
                      <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-slate-900" />
                      <div className="p-2.5 space-y-2" aria-hidden="true">
                        <div className="h-2 w-10 rounded bg-slate-800" />
                        <div className="rounded-lg bg-gradient-to-br from-blue-100 to-indigo-50 p-2.5 space-y-1.5">
                          <div className="h-2 w-4/5 rounded bg-slate-800/80" />
                          <div className="h-2 w-1/2 rounded bg-blue-700/80" />
                          <div className="h-3.5 w-12 rounded-full bg-blue-800 mt-2" />
                        </div>
                        <div className="h-10 sm:h-14 rounded-md bg-slate-100 shimmer" />
                        <div className="h-10 sm:h-14 rounded-md bg-slate-100 shimmer" style={{ animationDelay: '600ms' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal className="border-t border-slate-200 mt-16 md:mt-20 pt-14 md:pt-16">
                <div className="text-center mb-8 md:mb-10"><h3 className="text-2xl md:text-3xl font-light text-slate-900">See the Digital Engine in Action</h3></div>
                <div className="max-w-3xl mx-auto">
                  <a href="https://youtu.be/MHD1K_ViwCo" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 rounded-3xl overflow-hidden shadow-xl aspect-video flex items-center justify-center hover:-translate-y-1 transition-all duration-500">
                    <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-600/30 blur-3xl" aria-hidden="true" />
                    <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white/95 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"><Play size={28} className="text-blue-800 ml-1" fill="currentColor" /></div>
                    <p className="absolute bottom-5 md:bottom-6 text-white font-light text-base md:text-lg">Watch the Concept Rundown</p>
                  </a>
                </div>
              </Reveal>
            </div>
          </section>

          {/* CINEMATIC DARK SECTION */}
          <div className="h-20 md:h-28 bg-gradient-to-b from-slate-50 to-slate-950" aria-hidden="true" />
          <section className="relative overflow-hidden bg-slate-950 text-white py-24 md:py-36">
            <div className="blob top-0 left-1/4 w-72 h-72 md:w-[30rem] md:h-[30rem] bg-blue-700/25" aria-hidden="true" />
            <div className="blob bottom-0 right-1/4 w-64 h-64 md:w-[24rem] md:h-[24rem] bg-indigo-600/20" style={{ animationDelay: '-8s' }} aria-hidden="true" />
            <div className="relative mx-auto max-w-4xl px-6 text-center">
              <Reveal><p className="text-blue-300 text-xs font-semibold tracking-widest uppercase mb-6">The Dovlix way</p></Reveal>
              <Reveal delay={120}>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.15] mb-8">
                  We do not just make things look good.<br />
                  <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">We build systems that work.</span>
                </h2>
              </Reveal>
              <Reveal delay={240}><p className="text-slate-400 font-light text-base md:text-lg max-w-2xl mx-auto">Every project is engineered to save you time, bring in more clients, and run smoothly without constant attention from you.</p></Reveal>
            </div>
          </section>
          <div className="h-20 md:h-28 bg-gradient-to-b from-slate-950 to-white" aria-hidden="true" />

          {/* PRICING */}
          <section id="pricing" className="pb-20 md:pb-28 bg-white">
            <div className="mx-auto max-w-7xl px-6">
              <Reveal className="mb-12 md:mb-16 text-center">
                <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-3">Pricing</p>
                <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight">Transparent Pricing</h2>
              </Reveal>
              <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto pt-3">
                {tiers.map((tier, i) => (
                  <Reveal key={tier.name} delay={i * 120}>
                    <div className={`relative h-full bg-white rounded-3xl p-7 md:p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${tier.popular ? 'ring-2 ring-blue-400 shadow-xl shadow-blue-200/60' : 'ring-1 ring-slate-200 hover:ring-blue-200'}`}>
                      {tier.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-900 to-blue-700 text-white px-4 py-1 rounded-full text-xs font-semibold whitespace-nowrap">MOST POPULAR</div>}
                      <h3 className="text-xl font-medium text-slate-900 mb-4">{tier.name}</h3>
                      <div className="mb-6"><span className="text-4xl font-light text-slate-900">R{tier.price}</span><span className="text-slate-500 text-sm"> once off</span></div>
                      <div className="mb-6 pb-6 border-b border-slate-100"><span className="text-lg font-medium text-blue-800">R{tier.monthly}</span><span className="text-slate-500 text-sm"> /month</span></div>
                      <ul className="space-y-3 mb-8">{tier.features.map((f, j) => (<li key={j} className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle size={16} className="text-blue-700 mt-0.5 shrink-0" />{f}</li>))}</ul>
                      <button onClick={scrollToContact} className={`block w-full py-3.5 rounded-full font-medium text-sm transition-all active:scale-95 ${tier.popular ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white hover:from-blue-800 hover:to-blue-600' : 'border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-800'}`}>Get Started</button>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT / FINAL CTA */}
          <section id="contact" className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-b from-slate-50 to-blue-50/70 border-t border-slate-200">
            <div className="blob -top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-blue-300/25 pointer-events-none" aria-hidden="true" />
            <div className="blob -bottom-24 -right-16 w-64 h-64 md:w-96 md:h-96 bg-indigo-300/25 pointer-events-none" style={{ animationDelay: '-7s' }} aria-hidden="true" />
            <div className="relative mx-auto max-w-5xl px-6">
              <Reveal className="mb-12 md:mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight mb-4">Let's Build <span className="sheen font-normal">Something</span></h2>
                <p className="text-slate-500 font-light max-w-lg mx-auto">Tell us about your business and we will start the conversation.</p>
              </Reveal>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <Reveal>
                  {formStatus === 'sent' ? (
                    <div className="bg-white ring-1 ring-green-200 rounded-3xl p-10 text-center flex flex-col justify-center items-center h-full"><CheckCircle size={28} className="text-green-600 mb-5" /><h4 className="text-lg font-semibold text-slate-900 mb-2">Submitted</h4></div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <input type="text" placeholder="Your name" required className={inputCls} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                      <input type="email" placeholder="Your email" required className={inputCls} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                      <textarea placeholder="Your message" rows={4} required className={inputCls} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                      <button type="submit" disabled={formStatus === 'sending'} className="w-full py-4 rounded-full text-base font-medium bg-gradient-to-r from-blue-900 to-blue-700 text-white hover:from-blue-800 hover:to-blue-600 active:scale-95 disabled:opacity-60 transition-all">{formStatus === 'sending' ? 'Sending...' : 'Send Message'}</button>
                    </form>
                  )}
                </Reveal>
                <Reveal delay={120} className="flex flex-col justify-center gap-4">
                  <a href="tel:0715530427" className="flex items-center gap-4 bg-white/90 ring-1 ring-slate-200 rounded-2xl p-5 hover:-translate-y-1 hover:ring-blue-200 transition-all duration-300"><span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center"><Phone size={20} /></span><div><p className="text-base font-medium">Call Us</p><p className="text-sm text-slate-500">0715530427</p></div></a>
                  <a href="mailto:info@dovlix.com" className="flex items-center gap-4 bg-white/90 ring-1 ring-slate-200 rounded-2xl p-5 hover:-translate-y-1 hover:ring-blue-200 transition-all duration-300"><span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center"><Mail size={20} /></span><div><p className="text-base font-medium">Email Us</p><p className="text-sm text-slate-500">info@dovlix.com</p></div></a>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ============================== SERVICES ============================== */}
      {currentPage === 'services' && (
        <div className="relative pt-28 md:pt-32 pb-24 min-h-screen bg-white page-transition overflow-hidden">
          <div className="blob -top-24 right-0 w-72 h-72 md:w-[26rem] md:h-[26rem] bg-blue-200/30 pointer-events-none" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-6">
            <h1 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight mb-12 md:mb-16 text-center">What We Build For You</h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 100}>
                  <div className="group h-full bg-slate-50 ring-1 ring-slate-200 rounded-3xl p-7 hover:-translate-y-2 hover:shadow-xl hover:bg-white hover:ring-blue-200 transition-all duration-500">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-800 flex items-center justify-center mb-6">{s.icon}</div>
                    <h3 className="text-lg font-medium text-slate-900 mb-3">{s.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">{s.desc}</p>
                    <button onClick={scrollToContact} className="inline-flex items-center gap-2 text-sm font-medium text-blue-800 group-hover:gap-3 transition-all">Enquire <ArrowRight size={14} /></button>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-24 md:mt-32 pt-14 md:pt-16 border-t border-slate-200 max-w-3xl mx-auto">
              <h2 className="text-3xl font-light text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-slate-50 ring-1 ring-slate-200 rounded-2xl overflow-hidden hover:ring-blue-200 transition-all">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"><span className="font-medium text-slate-900">{faq.q}</span><ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} /></button>
                    <div className={`transition-all duration-300 overflow-hidden ${openFaq === i ? 'max-h-96 pb-6 px-5 md:px-6 opacity-100' : 'max-h-0 opacity-0'}`}><p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================== WHY US ============================== */}
      {currentPage === 'why-us' && (
        <div className="relative pt-28 md:pt-32 pb-24 min-h-screen bg-slate-50 page-transition overflow-hidden">
          <div className="blob -top-24 -left-24 w-72 h-72 md:w-[26rem] md:h-[26rem] bg-blue-200/30 pointer-events-none" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-6">

            <div className="max-w-3xl mx-auto mb-20 md:mb-24">
              <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-4 text-center">Our Story</p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-light text-slate-900 tracking-tight mb-10 text-center leading-tight">
                The digital agency industry is broken. We are fixing it.
              </h1>
              <div className="space-y-6 text-base md:text-lg text-slate-600 font-light leading-relaxed">
                {story.map((para, i) => (
                  <Reveal key={i}><p className={i === 2 ? 'font-medium text-slate-900' : ''}>{para}</p></Reveal>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-20 md:pt-24 mb-14 md:mb-16 text-center">
              <p className="text-blue-800 text-xs font-semibold tracking-widest uppercase mb-4">The Reality</p>
              <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight mb-6">Why You Need Dovlix</h2>
              <p className="text-slate-500 text-base font-light max-w-2xl mx-auto">The numbers do not lie. South African businesses are losing customers every day because they are invisible online.</p>
            </div>

            <div ref={statsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto mb-16 md:mb-20">
              {stats.map((s, i) => (
                <div key={s.k} className={`bg-white ring-1 ring-slate-200 rounded-3xl p-7 md:p-8 text-center shadow-sm scroll-reveal hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${statsVisible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }}>
                  <p className="text-5xl font-light sheen mb-3">{s.pre === '<' ? '<' : s.pre}{counts[s.k]}{s.suf}</p>
                  <p className="text-slate-700 text-sm font-medium mb-3 leading-relaxed">{s.label}</p>
                  <p className="text-slate-400 text-xs font-light">{s.src}</p>
                </div>
              ))}
            </div>

            <div className="max-w-4xl mx-auto space-y-8 md:space-y-12 mb-16 md:mb-20">
              <div className={`bg-white ring-1 ring-slate-200 rounded-3xl p-7 md:p-10 shadow-sm scroll-reveal hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${statsVisible ? 'visible' : ''}`} style={{ transitionDelay: '600ms' }}>
                <h3 className="text-2xl font-light text-slate-900 mb-4">The Risk of Waiting</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  When a potential customer searches for a service you offer, they almost always choose one of the first three businesses they find. If you do not have a website, or if it looks outdated, you are instantly handing those clients to your competitors.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                    <p className="text-4xl font-light text-red-500 mb-2">5-20</p>
                    <p className="text-slate-600 text-sm font-medium">potential clients lost every month</p>
                  </div>
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                    <p className="text-4xl font-light text-red-500 mb-2">R0</p>
                    <p className="text-slate-600 text-sm font-medium">earned online without a system</p>
                  </div>
                </div>
              </div>

              <div className={`bg-white ring-1 ring-slate-200 rounded-3xl p-7 md:p-10 shadow-sm scroll-reveal hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${statsVisible ? 'visible' : ''}`} style={{ transitionDelay: '700ms' }}>
                <h3 className="text-2xl font-light text-slate-900 mb-4">How Dovlix Changes the Game</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  We do not just build a website. We build a digital engine that works for you 24/7. We combine high converting design with automation and AI to ensure you capture every lead and operate more efficiently.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3"><CheckCircle className="text-blue-800 shrink-0 mt-0.5" size={20} /><span className="text-slate-600"><strong className="text-slate-900">Capture more leads:</strong> A modern website builds instant trust.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="text-blue-800 shrink-0 mt-0.5" size={20} /><span className="text-slate-600"><strong className="text-slate-900">Save time:</strong> Automation handles bookings and follow ups.</span></li>
                  <li className="flex items-start gap-3"><CheckCircle className="text-blue-800 shrink-0 mt-0.5" size={20} /><span className="text-slate-600"><strong className="text-slate-900">Never miss out:</strong> AI chatbots answer questions at 2 AM.</span></li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <button onClick={scrollToContact} className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white px-8 py-4 rounded-full text-base font-medium transition-all shadow-lg shadow-blue-200 hover:-translate-y-1 active:scale-95">
                Let's Modernise Your Business <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================== PRIVACY ============================== */}
      {currentPage === 'privacy' && (
        <div className="pt-28 md:pt-32 pb-24 min-h-screen bg-white page-transition">
          <div className="mx-auto max-w-4xl px-6">
            <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-4">Privacy Policy</h1>
            <p className="text-slate-500 mb-8">Last updated: November 2026</p>

            <div className="max-w-none text-slate-600 space-y-8">
              {privacy.map((sec) => (
                <section key={sec.h}>
                  <h2 className="text-xl md:text-2xl font-medium text-slate-900 mb-3">{sec.h}</h2>
                  <p className="leading-relaxed">{sec.p}{sec.email && <strong>info@dovlix.com</strong>}{sec.email && '.'}</p>
                  {sec.list && (
                    <ul className="list-disc pl-6 mt-4 space-y-2 leading-relaxed">
                      {sec.list.map(([label, text], i) => (
                        <li key={i}>{label && <strong>{label}:</strong>} {text}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer setCurrentPage={navigateTo} scrollToPricing={scrollToPricing} scrollToContact={scrollToContact} />
    </div>
  )
}
