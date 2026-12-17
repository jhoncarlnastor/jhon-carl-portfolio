import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'
import { CoupleMockup, PosMockup, StoreMockup } from './Mockups'
import { Icon, label, primary, secondary } from './ui'

export default function ProjectModal({ project, onClose }: { project: Project, onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement as HTMLElement | null
    dialog?.showModal()
    closeButton.current?.focus()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = oldOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [])

  async function dismiss(contact = false) {
    if (closing.current) return
    closing.current = true
    const dialog = ref.current
    if (dialog && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await dialog.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(100%)', opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})
    }
    onClose()
    if (contact) requestAnimationFrame(() => {
      const target = document.getElementById('contact')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    })
  }

  return <dialog ref={ref} aria-labelledby="case-title" onCancel={(event) => { event.preventDefault(); void dismiss() }} onClick={(event) => { if (event.target === event.currentTarget) void dismiss() }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[620px] overflow-y-auto bg-ivory text-carbon shadow-2xl backdrop:bg-night/55 motion-safe:animate-[drawer_.32s_cubic-bezier(.2,.75,.2,1)_both] motion-safe:backdrop:animate-[veil_.25s_ease-out_both] dark:backdrop:bg-black/65">
    <div className="min-h-full">
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-stone-line bg-ivory px-5 py-3 sm:px-9">
        <span className={`${label} text-terra-ink`}>Case study / {project.number}</span>
        <button ref={closeButton} type="button" onClick={() => void dismiss()} aria-label="Close case study" className="grid size-11 place-items-center rounded-full border border-stone-line hover:bg-cream"><Icon name="close" className="size-5" /></button>
      </div>
      <div className="px-5 py-7 sm:px-9 sm:py-9">
        <h2 id="case-title" className="font-display text-4xl leading-tight tracking-[-.055em] sm:text-5xl">{project.title}</h2>
        <p className="mt-1 font-display text-xl text-espresso">{project.subtitle[0].toUpperCase() + project.subtitle.slice(1)}</p>
        <div className="my-7 flex justify-center overflow-hidden rounded-lg border border-stone-line bg-[#efe4d6] p-4 sm:p-6 dark:bg-cream">
          {project.id === 'toku' && <div className="w-full"><PosMockup /></div>}
          {project.id === 'isha' && <div className="w-[175px]"><StoreMockup phone /></div>}
          {project.id === 'couple' && <div className="w-full"><CoupleMockup /></div>}
        </div>
        <div className="space-y-5">
          <section><h3 className="font-display text-lg">Project overview</h3><p className="mt-1 text-sm text-espresso">{project.overview}</p></section>
          <section><h3 className="font-display text-lg">The problem solved</h3><p className="mt-1 text-sm text-espresso">{project.problem}</p></section>
          <section><h3 className="font-display text-lg">Key features built</h3><ul className="mt-1 list-inside list-disc space-y-1 text-sm text-espresso">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          <section><h3 className="font-display text-lg">Tech stack</h3><ul className="mt-2 flex flex-wrap gap-2">{project.stack.map((tool) => <li key={tool} className={`${label} rounded border border-stone-line px-2.5 py-1.5 text-espresso`}>{tool}</li>)}</ul></section>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {'url' in project && <a href={project.url} target="_blank" rel="noreferrer" className={primary}>Visit live site <Icon name="diagonal" className="size-4" /></a>}
          <a href="#contact" className={'url' in project ? secondary : primary} onClick={(event) => { event.preventDefault(); void dismiss(true) }}>Discuss a similar project <Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
    </div>
  </dialog>
}
