import { useState } from 'react'
import About from './components/About'
import BookingBar from './components/BookingBar'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Visit from './components/Visit'

export default function App() {
  // Shared so a service picked in the footer is the one showing in the mirror.
  const [service, setService] = useState(0)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services active={service} onPick={setService} />
        <About />
        <Gallery />
        <Visit />
      </main>
      <Footer onPickService={setService} />
      <BookingBar />
    </>
  )
}
