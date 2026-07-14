import { useState } from 'react'

export function Quote() {
  return (
    <div className="quote-section">
      <div className="wrap reveal in">
        <blockquote>
          "Sterling found us a place in three weeks flat — no drama, no chasing, just straight answers the whole way through."
        </blockquote>
        <div className="quote-attr">— [Client Name], [Buyer / Seller / Tenant]</div>
      </div>
    </div>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div className="reveal in">
          <div className="section-head" style={{ marginBottom: 30 }}>
            <div className="eyebrow">Get In Touch</div>
            <h2>Tell us what you're after</h2>
          </div>
          <div className="info-line"><span className="lbl">Office</span><span className="val">[Address], Agadir, Morocco</span></div>
          <div className="info-line"><span className="lbl">Phone</span><span className="val">[+212 6XX XX XX XX]</span></div>
          <div className="info-line"><span className="lbl">Email</span><span className="val">[contact@sterlingagadir.com]</span></div>
          <div className="info-line"><span className="lbl">TikTok</span><span className="val">[@sterlingestateagents]</span></div>
        </div>
        <form className="reveal in" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <input type="text" placeholder="Full name" required />
          <input type="email" placeholder="Email" required />
          <select>
            <option>I want to buy</option>
            <option>I want to sell</option>
            <option>I want to rent</option>
          </select>
          <textarea placeholder="Tell us what you're after..." />
          <button type="submit" className="btn">{sent ? 'Message sent' : 'Send'}</button>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-row">
        <div className="footer-brand">
          <div className="brand-mark">S</div>
          <div>
            <div style={{ fontFamily: "'Fraunces',serif", color: '#fff' }}>Sterling Estate Agents</div>
            <div className="footer-note">Agadir, Morocco</div>
          </div>
        </div>
        <div className="footer-note">© 2026 Sterling Estate Agents. All rights reserved.</div>
      </div>
      <a href="#" className="whatsapp-fab" title="WhatsApp">💬</a>
    </footer>
  )
}
