import { useState } from 'react'
import { Icon } from './ui'

const orders = [
  { id: '#1042', name: 'Classic Takoyaki', extra: '2 × 8 pcs · Dine-in', state: 'NEW', color: 'bg-[#f5e3d7] text-[#81391f]' },
  { id: '#1041', name: 'Cheese Overload', extra: '1 × 12 pcs · Takeout', state: 'COOKING', color: 'bg-[#f6eacb] text-[#604511]' },
  { id: '#1040', name: 'Original Box', extra: '2 × 4 pcs · Dine-in', state: 'READY', color: 'bg-[#e2eadc] text-[#375137]' },
]

export function PosMockup() {
  return <div aria-hidden="true" className="preview-light overflow-hidden rounded-lg border border-[#d7c8ba] bg-ivory shadow-[0_14px_34px_#4b30282c]">
    <div className="flex h-7 items-center gap-1 border-b border-[#e9dfd3] bg-[#faf6f0] px-3">
      <i className="size-1.5 rounded-full bg-[#c67862]" /><i className="size-1.5 rounded-full bg-[#d7b683]" /><i className="size-1.5 rounded-full bg-[#8fa086]" />
      <span className="mx-auto rounded bg-[#eee7df] px-5 font-mono text-[8px] text-espresso">toku / kitchen</span>
    </div>
    <div className="grid grid-cols-[23%_77%]">
      <div className="bg-[#28201b] px-[9%] py-3 text-[#fff4e6]">
        <div className="mb-4 flex items-center gap-1.5 font-display text-[clamp(9px,1vw,14px)] font-extrabold"><span className="grid size-4 shrink-0 place-items-center rounded bg-terra text-[9px] text-carbon">T</span>TOKU<span className="-ml-1 text-terra">.</span></div>
        {['Overview', 'Kitchen', 'Orders', 'Inventory'].map((item, i) => <div key={item} className={`mb-1 flex items-center gap-1.5 rounded px-1.5 py-1 text-[clamp(6px,.8vw,10px)] ${i === 1 ? 'bg-[#5a3527] text-[#ffddc7]' : 'text-[#e1d2c2]'}`}><Icon name={i === 1 ? 'grid' : 'bag'} className="size-2.5 shrink-0" />{item}</div>)}
      </div>
      <div className="bg-[#fbf8f4] p-[4%]">
        <div className="flex items-center justify-between gap-1"><div><div className="font-mono text-[7px] font-semibold tracking-wider text-terra-ink">SERVICE DASHBOARD</div><div className="font-display text-[clamp(12px,1.65vw,22px)] font-extrabold leading-tight tracking-tight">Kitchen Display</div></div><span className="flex items-center gap-1 rounded-full bg-[#e8efe3] px-1.5 py-0.5 font-mono text-[7px] whitespace-nowrap text-[#375137]"><i className="size-1 rounded-full bg-sage" /> LIVE</span></div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {orders.map((order) => <div key={order.id} className="min-w-0 rounded border border-[#eaddd0] bg-ivory p-[8%]">
            <div className="font-mono text-[clamp(7px,.85vw,11px)] font-bold">{order.id}</div>
            <div className="mt-1 text-[clamp(6px,.8vw,10px)] leading-tight font-semibold">{order.name}</div>
            <div className="mt-1 text-[clamp(5px,.65vw,8px)] leading-tight text-espresso">{order.extra}</div>
            <div className={`mt-2 inline-block rounded px-1 py-0.5 font-mono text-[clamp(5px,.65vw,8px)] ${order.color}`}>{order.state}</div>
          </div>)}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 rounded border border-[#eaddd0] bg-ivory p-[3%] text-[clamp(7px,.85vw,11px)]"><span className="font-semibold">Receipt summary</span><span className="font-mono text-espresso">3 items&nbsp; <strong className="text-carbon">₱480.00</strong></span></div>
      </div>
    </div>
  </div>
}

const products = [
  ['Vintage denim', '0% 0%', '#c7b6a1'],
  ['Canvas tote', '100% 0%', '#e2d7c4'],
  ['Sunday knit', '0% 100%', '#b99a77'],
  ['Leather shoulder bag', '100% 100%', '#9a7b60'],
]

export function StoreMockup({ phone = false }: { phone?: boolean }) {
  return <div aria-hidden="true" className={`preview-light overflow-hidden bg-[#fbf7ed] ${phone ? 'rounded-[23px] border-[5px] border-[#30261f] shadow-[0_14px_32px_#4b302844]' : 'rounded-lg border border-[#cebbad] shadow-[0_14px_32px_#4b302840]'}`}>
    <div className={`relative flex items-center justify-between border-b border-[#e5d9c8] px-3 ${phone ? 'pt-4 pb-1.5' : 'py-2'}`}>
      {phone && <div className="absolute top-1 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-carbon" />}
      <span className="font-display text-[10px] font-extrabold tracking-tight">isha thrifts<span className="text-terra-ink">.</span></span><Icon name="bag" className="size-3" />
    </div>
    <div className="px-2.5 pt-2 pb-3">
      <div className="mb-1 text-center font-mono text-[7px] tracking-widest text-terra-ink">SECONDHAND, WELL CHOSEN</div>
      <div className="mb-2 text-center font-editorial text-[clamp(18px,2.2vw,34px)] leading-none">Good things, twice.</div>
      <div className={`grid gap-1.5 ${phone ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {products.map(([name, position, color]) => <div key={name} className="min-w-0">
          <div className="aspect-square rounded-[2px]" style={{ backgroundColor: color, backgroundImage: 'url(/thrift-products.png)', backgroundSize: '200% 200%', backgroundPosition: position }} />
          {phone && <div className="truncate pt-0.5 text-[7px] font-semibold">{name}</div>}
        </div>)}
      </div>
      {phone && <div className="mt-2 border-t border-[#e5d9c8] pt-1.5 text-[8px] text-espresso"><span className="mr-1 text-terra-ink">★★★★★</span> Customer reviews</div>}
    </div>
  </div>
}

const themes = [
  { name: 'Bubu & Dudu', text: 'Better together.', line: 'A LITTLE CORNER FOR US', bg: '#f3d9cf', ink: '#53352e', accent: '#a9604d' },
  { name: 'Photobooth', text: 'In the frame.', line: 'GOOD TIMES ON FILM', bg: '#e7dcc5', ink: '#3c3028', accent: '#786044' },
  { name: 'Pixel Arcade', text: 'Player two?', line: 'PRESS START TO PLAY', bg: '#d9e5d4', ink: '#233b30', accent: '#486b51' },
]

export function CoupleMockup() {
  const [active, setActive] = useState(0)
  const theme = themes[active]
  return <div className="flex h-full flex-col justify-center gap-3 px-4 py-5 sm:px-8">
    <div className="relative flex min-h-36 items-center justify-between gap-2 overflow-hidden rounded-lg border border-carbon/15 px-4 py-4 shadow-[0_8px_18px_#4b30281c] transition-colors sm:px-7" style={{ backgroundColor: theme.bg, color: theme.ink }} aria-live="polite">
      <div><div className="font-mono text-xs tracking-widest">{theme.line}</div><div className={`mt-2 leading-none ${active === 2 ? 'font-mono text-xl sm:text-3xl' : 'font-editorial text-4xl sm:text-5xl'}`}>{theme.text}</div></div>
      <svg viewBox="0 0 100 90" className="w-[29%] max-w-24 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true" style={{ color: theme.accent }}>
        {active === 0 && <><path d="M50 76 18 45C-1 22 27 7 50 29 73 7 101 22 82 45L50 76Z" /><path d="M16 8v12m-6-6h12m62 43v18m-9-9h18" /></>}
        {active === 1 && <><rect x="17" y="9" width="65" height="72" rx="2" transform="rotate(-8 50 45)" /><path d="m27 61 15-22 12 12 9-9 10 12M29 68l41-6" /><circle cx="60" cy="29" r="5" /></>}
        {active === 2 && <path d="M14 36h13V24h21v12h10V24h21v12h9v25H75v10H61V61H43v10H28V61H14Zm18 8h8v8h-8Zm30 0h8v8h-8Z" />}
      </svg>
    </div>
    <div className="flex flex-wrap gap-1.5" aria-label="Preview theme">
      {themes.map((item, index) => <button key={item.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`relative z-20 min-h-11 rounded-full border px-3 text-sm transition-colors ${active === index ? 'border-carbon bg-carbon text-ivory' : 'border-[#c8b8ac] bg-ivory text-espresso hover:bg-cream dark:border-[#796453]'}`}>{item.name}</button>)}
    </div>
  </div>
}
