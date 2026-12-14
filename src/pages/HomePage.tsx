import About from '../components/About'
import Achievements from '../components/Achievements'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Experience from '../components/Experience'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Skills from '../components/Skills'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Education />
      <Contact />
    </>
  )
}
