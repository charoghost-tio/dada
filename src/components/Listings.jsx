import { useState } from 'react'

const PROPERTIES = [
  {
    id: 1, type: 'sale', badge: 'For Sale',
    img: 'https://picsum.photos/seed/sterling-villa1/800/600',
    name: '[Villa Name]', loc: '[Neighborhood], Agadir',
    tags: ['[Price] MAD', '[X] m²', '[X] bed'],
  },
  {
    id: 2, type: 'rent', badge: 'For Rent',
    img: 'https://picsum.photos/seed/sterling-apt1/800/600',
    name: '[Apartment Name]', loc: '[Neighborhood], Agadir',
    tags: ['[Price] MAD/mo', '[X] m²', '[X] bed'],
  },
  {
    id: 3, type: 'sale', badge: 'New',
    img: 'https://picsum.photos/seed/sterling-prop1/800/600',
    name: '[Property Name]', loc: '[Neighborhood], Agadir',
    tags: ['[Price] MAD', '[X] m²', '[X] bed'],
  },
]

export default function Listings() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const visible = PROPERTIES.filter(p => filter === 'all' || p.type === filter)

  return (
    <section id="listings">
      <div className="wrap">
        <div className="section-head reveal in">
          <div className="eyebrow">Current Listings</div>
          <h2>A few of the properties we're handling right now</h2>
        </div>

        <div className="filter-tabs reveal in">
          {['all', 'sale', 'rent'].map(f => (
            <button
              key={f}
              className={`filter-tab${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f === 'sale' ? 'For Sale' : 'For Rent'}
            </button>
          ))}
        </div>

        <div className="listing-grid">
          {visible.map(p => (
            <div className="property reveal in" key={p.id}>
              <div className="property-img" onClick={() => setLightbox(p)}>
                <span className="badge">{p.badge}</span>
                <img src={p.img} alt={p.name} />
              </div>
              <div className="property-body">
                <h3>{p.name}</h3>
                <div className="loc">{p.loc}</div>
                <div className="property-tags">
                  {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox open" onClick={(e) => { if (e.target.classList.contains('lightbox')) setLightbox(null) }}>
          <span className="lightbox-close" onClick={() => setLightbox(null)}>&times;</span>
          <img src={lightbox.img} alt={lightbox.name} />
          <div className="lightbox-cap">{lightbox.name} — {lightbox.loc}</div>
        </div>
      )}
    </section>
  )
}
