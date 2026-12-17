import { projects, type Project } from '../data/projects'
import { CoupleMockup, PosMockup, StoreMockup } from './Mockups'
import { heading, Icon, label, SectionLabel, shell } from './ui'

export default function ProjectsBento({ onSelect }: { onSelect: (project: Project) => void }) {
  return <section id="work" aria-labelledby="work-title" className={`${shell} py-16 sm:py-22`}>
    <SectionLabel number="01">Selected work</SectionLabel>
    <div className="mt-4 mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <h2 id="work-title" className={heading}>Built for <em className="font-editorial text-[1.13em] font-normal tracking-[-.025em] text-terra-ink">real life.</em></h2>
      <p className="max-w-[34ch] text-sm leading-relaxed text-espresso">A few projects that turn everyday business headaches into simpler workflows.</p>
    </div>
    <div className="grid gap-4 md:grid-cols-[1.45fr_1fr] lg:grid-cols-3">
      {projects.map((project) => <article key={project.id} data-reveal className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-lg border border-stone-line bg-ivory transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_#402c1f14] ${project.id === 'isha' ? 'md:row-span-2' : 'lg:col-span-2'}`}>
        <div className={`relative flex items-center justify-center overflow-hidden ${project.id === 'toku' ? 'min-h-[250px] bg-[#ead9c9] p-7 sm:min-h-[320px] md:p-5 lg:p-9 dark:bg-[#392b23]' : project.id === 'isha' ? 'min-h-[320px] flex-1 bg-[#e2e3d4] p-7 dark:bg-[#30332a]' : 'min-h-[240px] bg-[#ebded4] dark:bg-[#362a27]'}`}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,#bcaa9a_1px,transparent_1px),linear-gradient(to_bottom,#bcaa9a_1px,transparent_1px)] [background-size:32px_32px] dark:opacity-15" />
          <div className={`${label} absolute top-3 left-3 rounded border border-carbon/15 bg-ivory px-2 py-1 text-espresso`}>No. {project.number}</div>
          {project.id === 'toku' && <div className="relative mt-3 w-full max-w-[550px] transition-transform duration-500 group-hover:scale-[1.035]"><PosMockup /></div>}
          {project.id === 'isha' && <div className="relative w-full max-w-[200px] rotate-[-7deg] transition-transform duration-500 group-hover:scale-[1.045]"><StoreMockup phone /></div>}
          {project.id === 'couple' && <div className="mt-5 w-full max-w-[600px]"><CoupleMockup /></div>}
        </div>
        <div className="flex justify-between gap-3 border-t border-stone-line p-5 sm:p-6">
          <div>
            <div className={`${label} mb-1 text-terra-ink`}>{project.category}</div>
            <h3 className="font-display text-xl leading-tight tracking-[-.04em] sm:text-2xl">{project.title} {project.subtitle}</h3>
            <p className="mt-2 text-sm text-espresso">{project.description}</p>
          </div>
          <button type="button" aria-label={`Read the ${project.title} case study`} aria-haspopup="dialog" onClick={() => onSelect(project)} className="grid size-11 shrink-0 place-items-center self-center rounded-full border border-stone-line text-carbon transition-colors after:absolute after:inset-0 after:z-10 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 group-hover:border-carbon group-hover:bg-carbon group-hover:text-ivory"><Icon name="diagonal" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
        </div>
      </article>)}
    </div>
  </section>
}
