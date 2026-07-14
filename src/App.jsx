import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Services from './components/Services.jsx'
import Listings from './components/Listings.jsx'
import { Quote, Contact, Footer } from './components/QuoteContactFooter.jsx'

export default function App() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Listings />
      <Quote />
      <Contact />
      <Footer />
    </>
  )
}
