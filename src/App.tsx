import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustMarquee from './components/TrustMarquee'
import ProjectsBento from './components/ProjectsBento'
import ProjectModal from './components/ProjectModal'
import Services from './components/Services'
import About from './components/About'
import ContactFooter from './components/ContactFooter'
import type { Project } from './data/projects'

export default function App() {
  const [project, setProject] = useState<Project | null>(null)
  const [service, setService] = useState('')

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.animate([{ opacity: 0.55, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' })
        observer.unobserve(target)
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return <>
    <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ivory focus:p-3" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <TrustMarquee />
      <ProjectsBento onSelect={setProject} />
      <Services onSelect={setService} />
      <About />
    </main>
    <ContactFooter service={service} onServiceChange={setService} />
    {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
  </>
}
