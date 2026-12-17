import { useState } from 'react'
import { Icon, primary } from './ui'

const links = ['Work', 'Services', 'About', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* The toggle still works without storage. */ }
  }

  return <header className="sticky top-0 z-40 px-4 pt-4 sm:px-9 sm:pt-5">
    <nav aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() } }} className="relative mx-auto flex min-h-[64px] max-w-[1184px] items-center justify-between rounded-full border border-stone-line bg-ivory/90 px-3 shadow-[0_5px_22px_#35221508] backdrop-blur-md sm:px-4">
      <a href="#main" onClick={() => setOpen(false)} aria-label="Jhon Carl Nastor, home" className="inline-flex min-h-11 items-center gap-3 rounded-full pr-2">
        <span className="grid size-10 place-items-center rounded-full bg-carbon text-ivory"><svg viewBox="0 0 32 32" className="size-7" aria-hidden="true"><path d="M13 8v11a4 4 0 0 1-7 2m20-11a7 7 0 1 0 0 12" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="square" /><circle cx="26" cy="25" r="1.4" fill="#c25e3b" /></svg></span>
        <span className="font-display text-sm tracking-[-.035em]">Jhon Carl Nastor</span>
      </a>
      <div className="hidden gap-1 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-3">
        {links.map((name) => <a key={name} href={`#${name.toLowerCase()}`} className="inline-flex min-h-11 items-center rounded-full px-2 text-sm text-espresso hover:bg-cream hover:text-carbon lg:px-3">{name}</a>)}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label="Dark mode" aria-pressed={dark} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme} className="grid size-11 place-items-center rounded-full border border-stone-line text-carbon transition-colors hover:bg-cream hover:text-terra-ink dark:border-[#796453]">
          <Icon name={dark ? 'sun' : 'moon'} className="size-5" />
        </button>
        <a href="#contact" className={`${primary} hidden min-h-11 rounded-full md:inline-flex`}>Start a Project <Icon name="diagonal" className="size-4" /></a>
        <button id="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} className="grid size-11 place-items-center rounded-full border border-stone-line md:hidden" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} className="size-5" /></button>
      </div>
      <div id="mobile-nav" hidden={!open} className="absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl border border-stone-line bg-ivory p-3 shadow-xl md:hidden">
        {links.map((name) => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center px-3 text-sm">{name}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className={`${primary} mt-2 w-full`}>Start a Project <Icon name="diagonal" className="size-4" /></a>
      </div>
    </nav>
  </header>
}
