import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

function App() {
  return (
    <main className="w-full">
      <section className="relative min-h-screen flex flex-col justify-center items-center text-white px-4 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop"
            alt="Background"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-900 opacity-90" />
        </div>
        <h1 className="text-5xl font-bold mb-4">Hi, I’m Bernabas Tesfaye</h1>
        <p className="text-xl mb-6">Full-Stack Web Developer | Cybersecurity-aware Coding</p>
        <div className="flex space-x-6 text-2xl">
          <a href="https://www.linkedin.com/in/bernabas-tesfaye-b65a93358/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/Bernabas4321" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://github.com/Bernabastes" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="mailto:bernetes4321@gmail.com"><FaEnvelope /></a>
        </div>
        <a href="#projects" className="mt-10 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition">View Projects</a>
      </section>
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </main>
  )
}

export default App
