import { useEffect, useState } from 'react'

const LINES = ['Property in Agadir,', 'done properly.']
const CHAR_DELAY = 30

function AnimatedHeading() {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 230)
    return () => clearTimeout(t)
  }, [])

  return (
    <h1 className="hero-anim-heading" style={{ letterSpacing: '-0.04em' }}>
      {LINES.map((line, lineIndex) => (
        <div key={lineIndex}>
          {[...line].map((char, charIndex) => {
            const delay = (lineIndex * line.length * CHAR_DELAY) + (charIndex * CHAR_DELAY)
            return (
              <span
                key={charIndex}
                className={`ch${started ? ' in' : ''}`}
                style={{ transitionDelay: `${delay}ms` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            )
          })}
        </div>
      ))}
    </h1>
  )
}

function FadeIn({ delay, duration = 1000, children, className = '', id }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])
  return (
    <div
      id={id}
      className={`hero-fade${visible ? ' in' : ''} ${className}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  )
}

export default function Hero() {
  return (
    <div className="hero-wrap">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-nav-outer">
        <nav className="liquid-glass hero-nav">
          <div className="hero-logo">STERLING</div>
          <div className="hero-nav-links">
            <a href="#listings">Properties</a>
            <a href="#services">Services</a>
            <a href="#listings">Buy</a>
            <a href="#listings">Rent</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className="hero-nav-btn">Get a Valuation</a>
        </nav>
      </div>

      <div className="hero-content-outer">
        <div className="hero-content-grid">
          <div>
            <AnimatedHeading />
            <FadeIn delay={800} id="heroSub">
              Buying, selling, and renting across Agadir — the same
              straight-talking approach you know from the TikTok.
            </FadeIn>
            <FadeIn delay={1200} id="heroBtns" className="hero-btn-row">
              <a href="#contact" className="hero-btn-solid">Get a Free Valuation</a>
              <a href="#listings" className="liquid-glass hero-btn-ghost">View Properties</a>
            </FadeIn>
          </div>
          <div className="hero-tag-col">
            <FadeIn delay={1400}>
              <div className="liquid-glass hero-tag">Buy. Sell. Rent.</div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  )
}
