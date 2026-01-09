'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAuth } from './contexts/AuthContext'

export default function Home() {
  const { isAuthenticated, user } = useAuth()
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [showFullHistory, setShowFullHistory] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    mainGame: '',
    currentRank: '',
    goal: ''
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('submitting')
    setFormMessage('')

    // Honeypot check (if filled, it's spam)
    const honeypot = (e.target as HTMLFormElement).querySelector('[name="website"]') as HTMLInputElement
    if (honeypot && honeypot.value) {
      setFormStatus('error')
      setFormMessage('Spam detected.')
      return
    }

    try {
      // Replace YOUR_FORMSPREE_ENDPOINT with your actual Formspree endpoint
      // Sign up at https://formspree.io, create a form, copy the endpoint, and paste it here
      const response = await fetch('https://formspree.io/f/mnjnezrz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          contact: formData.contact,
          mainGame: formData.mainGame,
          currentRank: formData.currentRank,
          goal: formData.goal,
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setFormStatus('success')
      setFormMessage('Application submitted successfully! We\'ll be in touch soon.')
      setFormData({ name: '', contact: '', mainGame: '', currentRank: '', goal: '' })
    } catch (error) {
      setFormStatus('error')
      setFormMessage('Something went wrong. Please try again or contact us directly.')
      console.error('Form submission error:', error)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen bg-esports-dark text-white">
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20 animate-pulse"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Exterminia Logo */}
        <div className="absolute top-6 left-6 z-20">
          <Link href="/">
            <Image
              src="/assets/icons/Exterminia_logo.png"
              alt="Exterminia Logo"
              width={120}
              height={40}
              className="h-auto"
              priority
            />
          </Link>
        </div>

        {/* Login/Dashboard Link */}
        <div className="absolute top-6 right-6 z-20">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-esports-purple/20 border border-esports-purple rounded-lg hover:bg-esports-purple/30 transition-colors"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-esports-purple/20 border border-esports-purple rounded-lg hover:bg-esports-purple/30 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up leading-tight">
            Rank up faster with a <span className="gradient-text">multi‑game Pro‑Player</span> as your coach
          </h1>
          <p className="text-xl md:text-2xl font-semibold mb-6 text-gray-300 animate-fade-in-up max-w-4xl mx-auto" style={{ animationDelay: '0.1s' }}>
            1:1 esports coaching from a former pro for 9z Team and Furious Gaming.
          </p>
          
          <div className="max-w-3xl mx-auto mb-8 text-left animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <ul className="space-y-3 text-lg text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-esports-cyan text-xl mt-1">✓</span>
                <span>Available in <strong>English or Spanish</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-esports-cyan text-xl mt-1">✓</span>
                <span>Grand Master / Radiant / Global Elite level coaching across <strong>Paladins, Overwatch, CS, Fortnite, Valorant & Marvel Rivals</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-esports-cyan text-xl mt-1">✓</span>
                <span><strong>Replay‑based coaching</strong> with timestamped feedback and clear improvement goals.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-esports-cyan text-xl mt-1">✓</span>
                <span><strong>Competitive mindset, teamplay, and comms</strong> from someone who has actually won events.</span>
              </li>
            </ul>
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href="#pricing">
              <button className="px-8 py-4 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold text-lg hover:scale-105 transition-transform glow-purple">
                Apply for coaching
              </button>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-esports-purple rounded-full flex justify-center">
            <div className="w-1 h-3 bg-esports-purple rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* WHY YOU'RE STUCK SECTION */}
      <section id="why-stuck" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-esports-dark to-gray-900 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/assets/images/freepik1.png"
            alt="Esports competitive environment"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Hard‑stuck? It's not just your aim.
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto text-lg">
            You can grind ranked for hundreds of hours and still feel stuck. Without a clear training plan and objective feedback from someone who's been at the top, you just repeat the same mistakes.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: 'Unknown Bad Habits',
                description: 'You don\'t know which habits are actually holding you back.',
                icon: '🔄'
              },
              {
                title: 'Solo Queue Chaos',
                description: 'Solo queue chaos makes it hard to practice the right way.',
                icon: '⚔️'
              },
              {
                title: 'Missing Pro Insights',
                description: 'You\'re not sure how pros think about positioning, timings, and win conditions.',
                icon: '🧠'
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-esports-purple transition-colors"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-esports-purple">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO'S COACHING YOU SECTION */}
      <section id="coach" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/assets/images/freepik2.jpeg"
            alt="Professional esports setup"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Coaching from a proven <span className="gradient-text">Pro‑Player</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto text-lg">
            Your coach isn't just high elo – there's a long track record of competing and winning at the highest levels in multiple games.
          </p>
          
          <div className="space-y-12">
            {/* Best Ranks */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-esports-purple">Best Ranks</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { game: 'Paladins', rank: 'Grand Master', image: '/assets/images/paladinss.jpg' },
                  { game: 'Overwatch', rank: 'Grand Master', image: '/assets/images/overwatch.jpg' },
                  { game: 'Counter‑Strike', rank: 'Global Elite / 25k', image: '/assets/images/counter-strike-2.png' },
                  { game: 'Fortnite', rank: 'Champion League Division 10', image: '/assets/images/fortnite.jpg' },
                  { game: 'Valorant', rank: 'Radiant', image: '/assets/images/valorant.png' },
                  { game: 'Marvel Rivals', rank: 'Eternity', image: '/assets/images/marvel-rivals.png' }
                ].map((item, index) => (
                  <div key={index} className="relative bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-esports-purple transition-colors overflow-hidden group">
                    {/* Game background image */}
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                      <Image
                        src={item.image}
                        alt={item.game}
                        fill
                        className="object-cover"
                      />
                    </div>
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="font-semibold text-lg mb-1">{item.game}</div>
                      <div className="text-esports-cyan">{item.rank}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Teams */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-esports-purple">Teams</h3>
              <div className="relative bg-gray-800/50 border border-gray-700 rounded-lg p-6 overflow-hidden">
                {/* Team logos background */}
                <div className="absolute inset-0 flex items-center justify-center gap-8 opacity-60">
                  <Image src="/assets/icons/9z_logo.png" alt="9z Team" width={80} height={80} className="object-contain" />
                  <Image src="/assets/icons/FG_logo.png" alt="Furious Gaming" width={80} height={80} className="object-contain" />
                  <Image src="/assets/icons/DH_logo.png" alt="Dark Horse" width={80} height={80} className="object-contain" />
                  <Image src="/assets/icons/ZTG_logo.png" alt="Zaga Talent Gaming" width={80} height={80} className="object-contain" />
                </div>
                {/* Content */}
                <p className="relative z-10 text-lg text-gray-300">
                  Former player for: <strong className="text-white">9z Team</strong>, <strong className="text-white">Furious Gaming</strong>, <strong className="text-white">Dark Horse</strong>, and <strong className="text-white">Zaga Talent Gaming</strong>.
                </p>
              </div>
            </div>

            {/* Key Tournaments */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-esports-purple">Key Tournaments & Results</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { tournament: 'Paladins Global Series LatAm', result: 'Top 1' },
                  { tournament: 'Paladins World Championship 2019 Qualifiers', result: '13–15th' },
                  { tournament: 'Fortnite World Cup Duos (Week 2)', result: 'Top 20' },
                  { tournament: 'Fortnite World Cup Duos (Week 8)', result: 'Top 18' },
                  { tournament: 'Fortnite Solos Cash Cup Contenders+', result: 'Top 6' },
                  { tournament: 'VALORANT Versus: LVP Open', result: 'Top 1' },
                  { tournament: 'VALORANT DEFENDERS', result: 'Top 1' },
                  { tournament: 'Valorant National League PERÚ', result: 'Top 1' }
                ].slice(0, showFullHistory ? 8 : 5).map((item, index) => (
                  <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-esports-purple transition-colors">
                    <div className="font-semibold mb-2">{item.tournament}</div>
                    <div className="text-esports-cyan font-semibold">{item.result}</div>
                  </div>
                ))}
              </div>
              {!showFullHistory && (
                <button
                  onClick={() => setShowFullHistory(true)}
                  className="mt-6 text-esports-purple hover:text-esports-cyan transition-colors font-semibold"
                >
                  See full competitive history →
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* HOW COACHING WORKS SECTION */}
      <section id="how-it-works" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-esports-dark overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/assets/images/freepik3.png"
            alt="Competitive esports environment"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            How the <span className="gradient-text">Rank Up Intensive</span> works
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto text-lg">
            This isn't generic advice. Every session is built around your current rank, role, and goals.
          </p>
          
          <div className="space-y-8">
            {[
              {
                step: '01',
                title: 'Profile & goals',
                description: 'You share your rank, region, role, and clips/VODs for review.',
                color: 'from-esports-purple to-esports-cyan'
              },
              {
                step: '02',
                title: 'Live 60‑minute session',
                description: 'We jump on Discord (screen share + comms) and break down your gameplay together.',
                color: 'from-esports-cyan to-esports-pink'
              },
              {
                step: '03',
                title: 'Detailed VOD review',
                description: 'You get timestamped notes showing exactly what to change and why.',
                color: 'from-esports-pink to-esports-purple'
              },
              {
                step: '04',
                title: '1–2 week training plan',
                description: 'Clear drills and focus points for your next ranked / scrim sessions.',
                color: 'from-esports-purple via-esports-cyan to-esports-pink'
              },
              {
                step: '05',
                title: 'DM support (Mon–Fri)',
                description: 'Ask questions and send clips while you implement the plan.',
                color: 'from-esports-cyan via-esports-purple to-esports-pink'
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="flex flex-col md:flex-row gap-6 items-center bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-esports-purple transition-colors"
              >
                <div className={`text-6xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent flex-shrink-0`}>
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#pricing">
              <button className="px-8 py-4 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold text-lg hover:scale-105 transition-transform glow-purple">
                Apply for coaching
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* OFFER & PRICING SECTION */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-esports-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Coaching <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto text-lg">
            High‑intensity 1:1 coaching for players in any region, in English or Spanish. Choose the package that fits your goals.
          </p>

          {/* Free VOD Review for First-Time Users */}
          {!isAuthenticated && (
            <div className="mb-12 bg-gradient-to-br from-green-900/20 to-esports-cyan/20 border-2 border-green-600 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">🎁 New to Coaching?</h3>
              <p className="text-gray-300 mb-6">
                Get a <strong>FREE 30-minute VOD Review</strong> when you create an account! Perfect for first-time users to experience professional coaching.
              </p>
              <Link href="/login">
                <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-esports-cyan rounded-lg font-semibold text-lg hover:scale-105 transition-transform">
                  Sign Up for Free VOD Review
                </button>
              </Link>
            </div>
          )}

          {/* Pricing Packages */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Basic Package */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-esports-purple transition-colors">
              <h3 className="text-2xl font-bold mb-2">Basic</h3>
              <div className="text-4xl font-bold mb-4">$45</div>
              <ul className="space-y-3 mb-6 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>30 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>1 session</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>Training plan</span>
                </li>
                <li className="text-sm text-gray-400 mt-4">
                  I will teach you all the basics and essential stuff that you need to become a better player.
                </li>
              </ul>
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <button className="w-full py-3 bg-esports-purple rounded-lg font-semibold hover:bg-esports-purple/80 transition-colors">
                    Subscribe
                  </button>
                </Link>
              ) : (
                <Link href="/login">
                  <button className="w-full py-3 border-2 border-esports-purple rounded-lg font-semibold hover:bg-esports-purple/20 transition-colors">
                    Login to Subscribe
                  </button>
                </Link>
              )}
            </div>

            {/* Standard Package */}
            <div className="bg-gradient-to-br from-esports-purple/20 to-esports-cyan/20 border-2 border-esports-purple rounded-xl p-6 relative hover:scale-105 transition-transform">
              <div className="absolute top-4 right-4 bg-esports-pink text-white px-3 py-1 rounded-full text-sm font-semibold">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <div className="text-4xl font-bold mb-4">$60</div>
              <ul className="space-y-3 mb-6 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>60 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>1 session</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>Training plan</span>
                </li>
                <li className="text-sm text-gray-400 mt-4">
                  Professional Coaching - I will help you achieve your desired goals such as KD/WIN/GOING PRO using advanced coaching techniques.
                </li>
              </ul>
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <button className="w-full py-3 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold hover:scale-105 transition-transform">
                    Subscribe
                  </button>
                </Link>
              ) : (
                <Link href="/login">
                  <button className="w-full py-3 border-2 border-esports-purple rounded-lg font-semibold hover:bg-esports-purple/20 transition-colors">
                    Login to Subscribe
                  </button>
                </Link>
              )}
            </div>

            {/* Premium Package */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-esports-purple transition-colors">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <div className="text-4xl font-bold mb-4">$250</div>
              <ul className="space-y-3 mb-6 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>60 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>5 sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-esports-cyan">✓</span>
                  <span>Training plan</span>
                </li>
                <li className="text-sm text-gray-400 mt-4">
                  Month Program - Ideal for going pro. We train together to rebuild your fundamentals in order to go pro & improve.
                </li>
              </ul>
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <button className="w-full py-3 bg-esports-purple rounded-lg font-semibold hover:bg-esports-purple/80 transition-colors">
                    Subscribe
                  </button>
                </Link>
              ) : (
                <Link href="/login">
                  <button className="w-full py-3 border-2 border-esports-purple rounded-lg font-semibold hover:bg-esports-purple/20 transition-colors">
                    Login to Subscribe
                  </button>
                </Link>
              )}
            </div>
          </div>

          {/* Application Form (for non-authenticated users) */}
          {!isAuthenticated && (
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Or Apply for Coaching</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
              
              {/* Success/Error Messages */}
              {formStatus === 'success' && (
                <div className="mb-4 p-4 bg-green-900/30 border border-green-600 rounded-lg text-green-300">
                  ✓ {formMessage}
                </div>
              )}
              
              {formStatus === 'error' && (
                <div className="mb-4 p-4 bg-red-900/30 border border-red-600 rounded-lg text-red-300">
                  ✗ {formMessage}
                </div>
              )}

              {/* Honeypot field (hidden from users, catches bots) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                style={{ position: 'absolute', left: '-9999px' }}
                aria-hidden="true"
              />

              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-esports-purple transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="contact" className="block text-sm font-medium mb-2 text-gray-300">
                  Email or Discord
                </label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-esports-purple transition-colors"
                  placeholder="your.email@example.com or Discord#1234"
                />
              </div>

              <div>
                <label htmlFor="mainGame" className="block text-sm font-medium mb-2 text-gray-300">
                  Main game
                </label>
                <input
                  type="text"
                  id="mainGame"
                  name="mainGame"
                  value={formData.mainGame}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-esports-purple transition-colors"
                  placeholder="Valorant, Fortnite, etc."
                />
              </div>

              <div>
                <label htmlFor="currentRank" className="block text-sm font-medium mb-2 text-gray-300">
                  Current rank
                </label>
                <input
                  type="text"
                  id="currentRank"
                  name="currentRank"
                  value={formData.currentRank}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-esports-purple transition-colors"
                  placeholder="e.g., Diamond 2, Grand Master, Radiant"
                />
              </div>

              <div>
                <label htmlFor="goal" className="block text-sm font-medium mb-2 text-gray-300">
                  What do you want to achieve in the next 4–8 weeks?
                </label>
                <textarea
                  id="goal"
                  name="goal"
                  value={formData.goal}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-esports-purple transition-colors resize-none"
                  placeholder="e.g., Reach Immortal rank, improve teamplay, fix positioning mistakes..."
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-4 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {formStatus === 'submitting' ? 'Submitting...' : 'Apply for coaching'}
              </button>
            </form>
            </div>
          )}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-esports-dark to-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          
          <div className="space-y-4">
            {[
              {
                question: 'Which games do you coach?',
                answer: 'Paladins, Overwatch, Counter‑Strike, Fortnite, Valorant, and Marvel Rivals.'
              },
              {
                question: 'Which languages and regions?',
                answer: 'Coaching available worldwide in English or Spanish.'
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden hover:border-esports-purple transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center font-semibold"
                >
                  <span>{faq.question}</span>
                  <span className={`text-esports-purple transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-400 animate-fade-in-up">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="mb-4">
                <Image
                  src="/assets/icons/Exterminia_logo.png"
                  alt="Exterminia Logo"
                  width={150}
                  height={50}
                  className="h-auto"
                />
              </div>
              <p className="text-gray-400">
                Transform your gameplay with personalized 1:1 esports coaching.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#hero" className="hover:text-esports-purple transition-colors">Home</a></li>
                <li><a href="#coach" className="hover:text-esports-purple transition-colors">About Coach</a></li>
                <li><a href="#pricing" className="hover:text-esports-purple transition-colors">Pricing</a></li>
                <li><a href="#faq" className="hover:text-esports-purple transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: [your-email]</li>
                <li>Discord: [your-discord]</li>
                <li>Twitter: [@your-handle]</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Rank Up Intensive. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
