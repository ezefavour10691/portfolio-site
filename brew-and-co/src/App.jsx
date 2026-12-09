import ChatWidget from './components/ChatWidget'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Gallery from './components/Gallery'
import Visit from './components/Visit'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Gallery />
      <Visit />
      <Footer />
      <ChatWidget />
    </div>
  )
}

export default App
