import { services } from '../data/projects'
import { heading, Icon, label, SectionLabel, shell } from './ui'

export default function Services({ onSelect }: { onSelect: (service: string) => void }) {
  return <section id="services" aria-labelledby="services-title" className="border-y border-stone-line bg-ivory/50">
    <div className={`${shell} py-16 sm:py-22`}>
      <SectionLabel number="02">Services</SectionLabel>
      <h2 id="services-title" className={`${heading} mt-4 mb-9`}>What I can <em className="font-editorial text-[1.13em] font-normal tracking-[-.025em] text-terra-ink">build for you.</em></h2>
      <div className="grid divide-y divide-stone-line border-y border-stone-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {services.map(({ title, detail, time }, index) => <article key={title} data-reveal className="flex flex-col py-6 md:px-5 md:py-7 md:first:pl-0 md:last:pr-0 lg:px-8">
          <span className={`${label} text-terra-ink`}>0{index + 1} /</span>
          <h3 className="mt-3 max-w-[19ch] font-display text-xl leading-tight tracking-[-.04em] lg:text-2xl">{title}</h3>
          <p className="mt-3 mb-5 max-w-[34ch] text-sm text-espresso">{detail}</p>
          <div className="mt-auto flex items-center justify-between gap-2"><span className={`${label} text-espresso`}>Est. {time}</span><a href="#contact" aria-label={`Inquire about ${title}`} onClick={() => onSelect(title)} className="group grid size-11 shrink-0 place-items-center rounded-full border border-stone-line transition-colors hover:bg-carbon hover:text-ivory"><Icon name="diagonal" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a></div>
        </article>)}
      </div>
    </div>
  </section>
}
