import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import Stats from './components/Stats'
import Promo from './components/Promo'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Location from './components/Location'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F0F0F5]" style={{ fontFamily: 'Outfit, sans-serif' }}>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Stats />
      <Promo />
      <Gallery />
      <Reviews />
      <FAQ />
      <Location />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
