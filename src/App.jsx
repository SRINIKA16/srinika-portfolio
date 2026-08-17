import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Internship from './components/Internship'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-text font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Internship />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
