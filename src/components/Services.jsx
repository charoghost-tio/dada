const SERVICES = [
  { num: '01', title: 'Buying', text: 'Villas, apartments, and land across Agadir — matched to budget and goals.' },
  { num: '02', title: 'Selling', text: 'Free valuation, professional listing, negotiation handled end to end.' },
  { num: '03', title: 'Renting', text: 'Long-term and seasonal rentals for locals, expats, and returning owners.' },
  { num: '04', title: 'Investment', text: 'Guidance for overseas buyers navigating the Moroccan property market.' },
]

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="section-head reveal in">
          <div className="eyebrow">What We Do</div>
          <h2>Everything on your side of the deal</h2>
        </div>
        <div className="service-grid reveal in">
          {SERVICES.map((s) => (
            <div className="svc" key={s.num}>
              <span className="num mono">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
