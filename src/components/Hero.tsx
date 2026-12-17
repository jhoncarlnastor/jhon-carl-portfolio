import { Icon, label, primary, secondary, shell } from './ui'

// Drop Jhon's photo in src/assets as jhon-carl-nastor.jpg, .jpeg, .png, .webp, or .avif.
const portraits = import.meta.glob<string>('../assets/jhon-carl-nastor.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const portrait = Object.values(portraits)[0]

export default function Hero() {
  return <section aria-labelledby="hero-title" className={`${shell} relative`}>
    <div className="grid items-center gap-y-7 pt-10 pb-7 sm:gap-x-4 sm:py-8 sm:max-md:grid-cols-12 md:grid-cols-12 md:gap-x-5 lg:min-h-[min(530px,calc(100svh-140px))] lg:gap-x-6">
      <div className="min-w-0 sm:col-span-7">
        <div className={`${label} mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#ded8cc] bg-ivory/70 px-3 py-1.5 text-espresso md:mb-5 motion-safe:animate-[rise_.6s_both] dark:border-stone-line`}>
          <span className="size-2 shrink-0 rounded-full bg-sage motion-safe:animate-[beacon_2.8s_ease-out_infinite]" /> AVAILABLE FOR Q1 2027 PROJECTS
        </div>
        <h1 id="hero-title" className="max-w-[700px] font-display text-[2.75rem] font-extrabold leading-[1.015] tracking-[-.065em] sm:text-[clamp(2.25rem,4.85vw,4.4rem)] motion-safe:animate-[rise_.75s_.07s_both]">I build websites<br className="hidden sm:block" /> that actually <em className="inline-block pr-[.08em] font-editorial text-[1.19em] leading-[.75] font-normal tracking-[-.035em] text-terra-ink">work</em><br className="hidden sm:block" /> for your business<span className="text-terra">.</span></h1>
        <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] font-normal text-espresso md:mt-5 md:text-base motion-safe:animate-[rise_.75s_.15s_both]">I'm Jhon Carl Nastor, a freelance web developer based in Quezon City. I build storefronts, POS systems, and websites that make running your business easier.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-6 motion-safe:animate-[rise_.75s_.23s_both]">
          <a href="#work" className={`${primary} font-bold`}>Explore my work <Icon name="diagonal" className="size-4" /></a>
          <a href="#contact" className={secondary}>Let's talk <Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      {portrait && <img src={portrait} alt="Portrait of Jhon Carl Nastor" className="mx-auto aspect-[4/3] w-full min-w-0 max-w-[480px] rounded-sm object-cover object-[50%_23%] drop-shadow-[0_8px_12px_#160f162e] sm:col-span-5 lg:mr-0 motion-safe:animate-[portrait-pop_.9s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:transition-[scale] motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:scale-[1.03] dark:drop-shadow-[0_8px_12px_#09070566] dark:[mask-image:radial-gradient(ellipse_at_50%_46%,#000_68%,#000e_91%,#000c_100%)]" />}
    </div>
    <div className={`${label} flex flex-wrap items-center justify-between gap-2 border-t border-stone-line py-3 text-espresso`}>
      <span className="flex items-center gap-2"><Icon name="pin" className="size-4 text-terra-ink" /> Quezon City, PH</span>
      <a href="#work" className="flex min-h-11 items-center gap-2 hover:text-terra-ink">Scroll to explore <Icon name="down" className="size-4" /></a>
    </div>
  </section>
}
