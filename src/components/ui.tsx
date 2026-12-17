import type { SVGProps } from 'react'

const icons = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M7 6h11v11" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
  bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  spark: <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />,
  moon: <path d="M20.9 13.1a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" /></>,
}

export function Icon({ name, ...props }: { name: keyof typeof icons } & SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{icons[name]}</svg>
}

export const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-9 lg:px-12'
export const label = 'font-mono text-xs font-medium uppercase tracking-[.12em]'
export const heading = 'font-display text-[clamp(2.5rem,5.1vw,4.65rem)] font-normal leading-[1.02] tracking-[-.055em]'
export const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] bg-terra px-5 py-2 text-sm text-[#100a07] transition-colors hover:bg-terra-ink hover:text-ivory dark:hover:text-night'
export const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] border border-stone-line bg-ivory/50 px-5 py-2 text-sm font-normal transition-colors hover:bg-stone-line'

export function SectionLabel({ number, children }: { number: string, children: string }) {
  return <div className={`${label} flex items-center gap-3 text-espresso`}><span className="text-terra-ink">{number}</span><span className="h-px w-5 bg-terra" />{children}</div>
}
