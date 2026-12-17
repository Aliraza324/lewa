import About from './components/About'
import BookingBar from './components/BookingBar'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Visit from './components/Visit'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <BookingBar />
    </>
  )
}
