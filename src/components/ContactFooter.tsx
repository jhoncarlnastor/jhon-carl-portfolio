import { useState, type FormEvent } from 'react'
import { services } from '../data/projects'
import { heading, Icon, label, primary, shell } from './ui'

const address = 'jhoncarlnastor@gmail.com'
const field = 'min-h-12 w-full rounded-[4px] border border-[#79695d] bg-[#27211d] px-3 py-2 text-sm text-paper placeholder:text-[#c7b7ab] focus-visible:outline-paper aria-invalid:border-[#f0a88d]'
const fields = ['name', 'email', 'service', 'brief'] as const
type Field = typeof fields[number]

export default function ContactFooter({ service, onServiceChange }: { service: string, onServiceChange: (service: string) => void }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [draft, setDraft] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(address)
      setCopyStatus('Copied to clipboard.')
    } catch {
      setCopyStatus('Couldn’t copy automatically. Select and copy the address below.')
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: Field) => String(data.get(key) ?? '').trim()
    const next: Partial<Record<Field, string>> = {}
    if (!value('name')) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) next.email = 'Please enter a valid email address.'
    if (!value('service')) next.service = 'Please choose a service.'
    if (!value('brief')) next.brief = 'Please tell me a little about your project.'
    setErrors(next)
    const first = fields.find((key) => next[key])
    if (first) {
      ;(form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    const subject = `Project inquiry — ${value('service')}`
    const body = `Hi Jhon,\n\n${value('brief')}\n\nName: ${value('name')}\nEmail: ${value('email')}\nService: ${value('service')}`
    const url = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraft(url)
    window.location.href = url
  }

  const error = (key: Field) => errors[key] ? <span id={`error-${key}`} className="text-sm text-[#ffbba2]">{errors[key]}</span> : null
  const accessibility = (key: Field) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `error-${key}` : undefined })

  return <footer id="contact" tabIndex={-1} className="bg-night text-paper outline-offset-[-4px] [color-scheme:dark] dark:border-t dark:border-stone-line dark:bg-[#161210]">
    <div className={`${shell} pt-16 sm:pt-22`}>
      <div className={`${label} flex items-center gap-3 text-[#f0b399]`}>04 <span className="h-px w-5 bg-terra" /> Contact</div>
      <div className="mt-5 grid gap-10 md:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <h2 className={heading}>Have a project in mind? <em className="font-editorial text-[1.1em] font-normal tracking-[-.025em] text-[#f0b399]">Let’s build something that works.</em></h2>
          <button type="button" onClick={copyEmail} className="mt-7 inline-flex min-h-12 max-w-full items-center gap-3 rounded-[5px] border border-[#79695d] px-3 py-2 text-sm transition-colors hover:bg-[#3e332c] sm:px-4" aria-label={`Copy email address ${address}`}><Icon name={copyStatus.startsWith('Copied') ? 'check' : 'copy'} className="size-4 shrink-0" /><span className="break-all">{address}</span></button>
          <p role="status" className="mt-2 min-h-6 text-sm text-[#f0b399]">{copyStatus}</p>
          {copyStatus.startsWith('Couldn’t') && <a className="text-sm underline" href={`mailto:${address}`}>{address}</a>}
        </div>
        <form noValidate onSubmit={submit} onChange={(event) => {
          const name = fields.find((key) => key === event.target.getAttribute('name'))
          if (name && errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
          if (draft) setDraft('')
        }} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid content-start gap-1 text-sm font-medium">Name<input name="name" required autoComplete="name" maxLength={120} placeholder="Your name" className={field} {...accessibility('name')} />{error('name')}</label>
            <label className="grid content-start gap-1 text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com" className={field} {...accessibility('email')} />{error('email')}</label>
          </div>
          <label className="grid gap-1 text-sm font-medium">Service<select name="service" required value={service} onChange={(event) => onServiceChange(event.target.value)} className={field} {...accessibility('service')}><option value="">Choose a service</option>{services.map(({ title }) => <option key={title}>{title}</option>)}<option>Something else</option></select>{error('service')}</label>
          <label className="grid gap-1 text-sm font-medium">Project brief<textarea name="brief" required rows={4} maxLength={2500} placeholder="What are you looking to build?" className={`${field} resize-y`} {...accessibility('brief')} />{error('brief')}</label>
          <div className="flex flex-col items-start gap-2">
            <button type="submit" className={`${primary} w-full sm:w-auto`}>Prepare inquiry <Icon name="diagonal" className="size-4" /></button>
            <p className="text-sm text-[#e2d4ca]">Opens a draft in your email app for you to send.</p>
          </div>
          {draft && <p role="status" className="rounded border border-[#79695d] p-3 text-sm text-[#f0b399]">Thanks for sharing your plans! Your draft is ready. If it didn’t open, <a href={draft} className="underline underline-offset-2">open it again</a>.</p>}
        </form>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-5 border-t border-[#53473e] py-3 text-sm text-[#e2d4ca]">
        <span>© {new Date().getFullYear()} Jhon Carl Nastor</span>
        <a href="#main" className="flex min-h-11 items-center gap-2 hover:text-paper">Back to top <Icon name="diagonal" className="size-4" /></a>
      </div>
    </div>
  </footer>
}
