import ChatWidget from './components/ChatWidget'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <Navbar />
      <Hero />
      <div className="flex-1 flex items-center justify-center p-6">
        <h1 className="text-4xl font-bold text-amber-800">Brew & Co.</h1>
      </div>
      <ChatWidget />
    </div>
  )
}

export default App
