import { Icon, label, SectionLabel, shell } from './ui'

const stats = [['01', 'Live deployed apps'], ['02', 'Mobile-first craft'], ['03', 'Direct client support']]

export default function About() {
  return <section id="about" aria-labelledby="about-title" className={`${shell} py-16 sm:py-22`}>
    <SectionLabel number="03">About me</SectionLabel>
    <div className="mt-5 grid gap-6 md:grid-cols-[1.25fr_1fr] md:gap-12">
      <h2 id="about-title" className="font-display text-[clamp(2.05rem,3.9vw,3.65rem)] leading-[1.09] tracking-[-.055em]">I build practical web tools that save business owners <em className="font-editorial text-[1.15em] leading-[.9] font-normal text-terra-ink">hours of manual work.</em></h2>
      <div className="space-y-4 self-center text-[15px] leading-[1.7] text-espresso">
        <p>I’m Jhon Carl Nastor, an independent web developer in Quezon City. I work directly with small business owners and online sellers to build tools that fit the way they already work.</p>
        <p>I handle the design, development, and launch myself. You’ll talk to the same person who builds your site, and you’ll know what’s happening at every step.</p>
        <div className={`${label} flex items-center gap-2 pt-1 text-terra-ink`}><Icon name="pin" className="size-4" /> Quezon City, Philippines</div>
      </div>
    </div>
    <ul className="mt-9 grid divide-y divide-stone-line border-y border-stone-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map(([index, title]) => <li key={title} className="flex items-center gap-3 py-4 sm:px-4 sm:first:pl-0 lg:px-6"><span className={`${label} text-terra-ink`}>{index}</span><span className="font-display text-sm">{title}</span></li>)}
    </ul>
  </section>
}
