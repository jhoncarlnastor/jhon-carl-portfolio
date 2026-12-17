import { Icon, label, shell } from './ui'

const tools = ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel', 'Figma']

export default function TrustMarquee() {
  return <section aria-label="Tools I build with" className="border-y border-stone-line bg-[#f1ebe3] dark:bg-ivory">
    <div className={`${shell} flex min-h-14 items-stretch`}>
      <div className={`${label} z-10 flex shrink-0 items-center border-r border-stone-line pr-4 text-espresso sm:pr-7`}>Built with</div>
      <ul className="sr-only">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      <div aria-hidden="true" className="group flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_94%,transparent)]">
        <div className="flex w-max shrink-0 motion-safe:animate-[ticker_33s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[0, 1].map((i) => <div key={i} className="flex items-center">{[...tools, ...tools].map((tool, j) => <span key={`${tool}-${j}`} className={`${label} flex items-center gap-8 whitespace-nowrap px-4 text-carbon sm:gap-11 sm:px-6`}><Icon name="spark" className="size-3 text-terra-ink" />{tool}</span>)}</div>)}
        </div>
      </div>
    </div>
  </section>
}
