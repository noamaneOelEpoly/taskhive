import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import KanbanDemo from './components/KanbanDemo'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  const [showDemo, setShowDemo] = useState(false)

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar onTryDemo={() => setShowDemo(true)} />
      {showDemo ? (
        <KanbanDemo onBack={() => setShowDemo(false)} />
      ) : (
        <>
          <Hero onTryDemo={() => setShowDemo(true)} />
          <Features />
          <HowItWorks />
          <Pricing />
          <Testimonials />
        </>
      )}
      <Footer />
    </div>
  )
}

export default App
