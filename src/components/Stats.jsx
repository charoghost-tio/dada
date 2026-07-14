import { useEffect, useRef, useState } from 'react'

function Counter({ target, label }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) {
        done.current = true
        const duration = 1400
        const start = performance.now()
        function tick(now) {
          const p = Math.min((now - start) / duration, 1)
          setValue(Math.floor(p * target))
          if (p < 1) requestAnimationFrame(tick)
          else setValue(target)
        }
        requestAnimationFrame(tick)
        io.unobserve(entry.target)
      }
    }, { threshold: 0.5 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [target])

  return (
    <div className="stat reveal in" ref={ref}>
      <div className="num">{value}</div>
      <div className="lbl">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap stats-grid">
        <Counter target={120} label="Properties Handled" />
        <Counter target={3} label="Languages Served" />
        <Counter target={98} label="% Client Satisfaction" />
        <Counter target={14} label="Days Avg. To Close" />
      </div>
    </div>
  )
}
