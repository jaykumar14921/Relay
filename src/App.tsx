import { useEffect, useId, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import Mascot from './Mascot'

const paths = {
  logo: 'M5 7l7-4 7 4v10l-7 4-7-4z M5 7l7 4 7-4m-7 4v10',
  home: 'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
  projects: 'M3 7V5h7l2 2h9v13H3z',
  clients: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M21 21v-2a4 4 0 0 0-3-4m-2-12a4 4 0 0 1 0 8',
  finance: 'M3 6h16a2 2 0 0 1 2 2v11H3z M3 6l14-3v3m4 5h-6v4h6m-4-2h.01',
  hiring: 'M3 7h18v13H3z M8 7V4h8v3M3 12a21 21 0 0 0 18 0m-9 0v3',
  sales: 'M3 17l6-6 4 4 8-9m-6 0h6v6',
  system: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z M16 16l5 5',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6-6-6 6 6 6',
  calendar: 'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  video: 'M3 6h13v12H3z M16 10l5-3v10l-5-3',
  inbox: 'M3 13l3-8h12l3 8v7H3z M3 13h5l2 3h4l2-3h5',
  alert: 'M12 3l10 18H2z M12 9v4m0 4h.01',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M4 6h16M4 12h16M4 18h16',
  chat: 'M21 4H3v13h5l4 4v-4h9z M7 9h10m-10 4h6',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  switch: 'm8 9 4-4 4 4m-8 6 4 4 4-4',
} as const

type IconName = keyof typeof paths
function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name]} /></svg>
}

const areas = [
  { name: 'Projects', icon: 'projects', tint: 'bg-[#edf0ff] text-[#3848ab] dark:bg-[#171a33] dark:text-[#aab4ff]', description: 'Deliverables, reviews, and milestones across the studio.' },
  { name: 'Clients', icon: 'clients', tint: 'bg-[#e8f3ff] text-[#245781] dark:bg-[#0f2231] dark:text-[#8fcaf5]', description: 'Client conversations and decisions in one place.' },
  { name: 'Finance', icon: 'finance', tint: 'bg-[#e5f5ec] text-[#226448] dark:bg-[#0f261b] dark:text-[#85d6ac]', description: 'Invoices, purchase orders, and billing follow-ups.' },
  { name: 'Hiring', icon: 'hiring', tint: 'bg-[#fff0e7] text-[#99471c] dark:bg-[#2c180d] dark:text-[#f5ae85]', description: 'Staffing decisions, candidates, and interviews.' },
  { name: 'Sales', icon: 'sales', tint: 'bg-[#f4eaff] text-[#753694] dark:bg-[#24132e] dark:text-[#d6a5ee]', description: 'Proposals, renewals, and upcoming opportunities.' },
] as const

type Area = typeof areas[number]['name']
type Owner = 'team' | 'client'
type Page = Area | 'Home' | 'Call prep' | 'Design system'
type Work = { id: number; area: Area; title: string; account: string; owner: Owner; due: string; detail: string; done?: boolean }
const client = 'Northstar Studio'
const initial: Work[] = [
  { id: 1, area: 'Projects', title: 'Review homepage concepts', account: client, owner: 'team', due: 'Today', detail: 'Alex and Mia to review the revised homepage concepts. Bring both options to the call and recommend one.' },
  { id: 2, area: 'Clients', title: 'Confirm launch date', account: client, owner: 'client', due: 'Today', detail: 'Sophie needs to confirm whether the earlier launch date works for her team.' },
  { id: 3, area: 'Finance', title: 'Send milestone invoice', account: client, owner: 'team', due: 'Overdue', detail: 'Finance to issue invoice INV-1042 for the $8,400 design milestone after confirming the billing contact.' },
  { id: 4, area: 'Hiring', title: 'Share motion designer shortlist', account: client, owner: 'team', due: 'Today', detail: 'Two freelance motion designers are available for launch week. Mia will share a recommendation and availability.' },
  { id: 5, area: 'Sales', title: 'Approve phase two proposal', account: client, owner: 'client', due: 'Today', detail: 'The $24,000 phase two proposal covers campaign templates and social assets. Awaiting Sophie’s approval before scheduling.' },
  { id: 6, area: 'Projects', title: 'Approve final brand assets', account: client, owner: 'client', due: 'Today', detail: 'Northstar to approve the final wordmark and colour variations before assets go to production.' },
  { id: 7, area: 'Finance', title: 'Confirm purchase order number', account: client, owner: 'client', due: 'Tomorrow', detail: 'Northstar’s procurement team is checking the PO number for the next production milestone.' },
  { id: 8, area: 'Projects', title: 'Send revised packaging mockups', account: 'Fieldwork Co.', owner: 'team', due: 'Today', detail: 'Send the two dieline variations to the Fieldwork team for their first review.' },
  { id: 9, area: 'Clients', title: 'Share translated launch copy', account: 'Fieldwork Co.', owner: 'client', due: 'Tomorrow', detail: 'The client is gathering approved French copy for the label.' },
  { id: 10, area: 'Sales', title: 'Draft spring campaign estimate', account: 'Juniper Goods', owner: 'team', due: 'Friday', detail: 'Prepare a first estimate for the spring launch campaign.' },
  { id: 11, area: 'Hiring', title: 'Schedule producer interview', account: 'Juniper Goods', owner: 'team', due: 'Tomorrow', detail: 'Coordinate a first interview with the producer shortlisted for the account.' },
]

const status = {
  team: { text: 'Waiting on us', style: 'bg-team text-team-ink dark:bg-[#1a1c36] dark:text-[#b4bcff]' },
  client: { text: 'Waiting on client', style: 'bg-client text-client-ink' },
  done: { text: 'Resolved', style: 'bg-done text-done-ink' },
} as const
const areaFor = (name: Area) => areas.find(area => area.name === name)!

function Button({ children, variant = 'secondary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'light' | 'quiet' }) {
  const styles = { primary: 'bg-brand text-white hover:bg-[#243bb6]', secondary: 'border border-line bg-surface hover:bg-canvas dark:hover:bg-hover', light: 'bg-white text-[#253bb4] hover:bg-[#edf1ff] dark:text-black dark:hover:bg-[#d4d4d4]', quiet: 'text-brand hover:bg-team' }
  return <button type="button" className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:bg-line disabled:text-muted ${styles[variant]} ${className}`} {...props}>{children}</button>
}

function Input({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="grid gap-2 font-semibold">{label}<span className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-muted focus-within:ring-2 focus-within:ring-brand"><Icon name="search" /><input {...props} className="w-full min-w-0 py-2.5 font-normal text-ink outline-none! placeholder:text-muted" /></span></label>
}

function Tag({ value }: { value: keyof typeof status }) {
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${status[value].style}`}><span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />{status[value].text}</span>
}

function Card({ children, className = '', surface = 'standard' }: { children: ReactNode; className?: string; surface?: 'standard' | 'hero' | 'tint' }) {
  const surfaces = { standard: 'border border-line bg-surface', hero: 'bg-[#2d45cf] text-white dark:border dark:border-line dark:bg-surface', tint: 'border border-brand/30 bg-team' }
  return <div className={`min-w-0 rounded-xl ${surfaces[surface]} ${className}`}>{children}</div>
}

function Alert({ children, icon = 'alert', className = '' }: { children: ReactNode; icon?: IconName; className?: string }) {
  return <div className={`flex items-start gap-2.5 rounded-lg bg-team px-3.5 py-3 text-sm text-team-ink ${className}`}><Icon name={icon} className="mt-0.5" /><div>{children}</div></div>
}

function Empty({ title, children }: { title: string; children: ReactNode }) {
  return <div className="grid justify-items-center gap-2 px-4 py-8 text-center"><span className="grid size-11 place-items-center rounded-xl bg-team text-brand"><Icon name="inbox" /></span><p className="font-bold">{title}</p><p className="text-muted">{children}</p></div>
}

function Tabs({ options, value, onChange, label }: { options: readonly string[]; value: string; onChange: (value: string) => void; label: string }) {
  const id = useId()
  return <div aria-label={label} role="tablist" className="flex flex-wrap gap-1" onKeyDown={e => {
    const current = options.indexOf(value)
    const next = e.key === 'ArrowRight' ? (current + 1) % options.length : e.key === 'ArrowLeft' ? (current + options.length - 1) % options.length : e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1 : -1
    if (next < 0) return
    e.preventDefault()
    onChange(options[next])
    document.getElementById(`${id}-${next}`)?.focus()
  }}>{options.map((option, index) => <button type="button" key={option} id={`${id}-${index}`} role="tab" aria-selected={value === option} tabIndex={value === option ? 0 : -1} onClick={() => onChange(option)} className={`min-h-11 rounded-lg px-3 font-bold ${value === option ? 'bg-team text-team-ink' : 'text-muted hover:bg-canvas dark:hover:bg-hover'}`}>{option}</button>)}</div>
}

function AreaIcon({ area }: { area: Area }) {
  const meta = areaFor(area)
  return <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${meta.tint}`}><Icon name={meta.icon} size={17} /></span>
}

function TableRow({ item, onOpen }: { item: Work; onOpen: (item: Work) => void }) {
  return <li className="border-t border-line first:border-t-0"><button type="button" onClick={() => onOpen(item)} className="grid min-h-[66px] w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-2.5 text-left hover:bg-canvas dark:hover:bg-hover focus-visible:outline-offset-[-3px] sm:px-5">
    <AreaIcon area={item.area} />
    <span className="min-w-0"><span className="block font-bold leading-snug">{item.title}</span><span className="mt-0.5 block text-sm text-muted">{item.area} <span aria-hidden="true">·</span> {item.account}</span></span>
    <Icon name="right" size={16} className="col-start-3 row-start-1 text-muted min-[550px]:hidden" />
    <span className="col-start-2 flex flex-wrap items-center gap-x-2 gap-y-1 min-[550px]:col-start-3 min-[550px]:row-start-1 min-[550px]:justify-end"><Tag value={item.done ? 'done' : item.owner} /><span className={`hidden w-[64px] text-right text-sm xl:inline ${item.due === 'Overdue' && !item.done ? 'font-bold text-danger' : 'text-muted'}`}>{item.done ? 'Done' : item.due}</span><Icon name="right" size={15} className="hidden text-muted xl:block" /></span>
  </button></li>
}

function matchesFilter(item: Work, filter: string) {
  return filter === 'All items' || (!item.done && status[item.owner].text === filter)
}

function OrbitalArt() {
  return <svg aria-hidden="true" viewBox="0 0 530 232" fill="none" className="pointer-events-none absolute inset-y-0 right-0 dark:grayscale dark:opacity-40 hidden h-full w-[52%] min-w-[490px] md:block" preserveAspectRatio="xMaxYMid slice">
    <defs>
      <linearGradient id="orbits" x1="80" y1="220" x2="460" y2="15" gradientUnits="userSpaceOnUse"><stop stopColor="#a5b5ff" stopOpacity="0" /><stop offset=".56" stopColor="#a5b5ff" stopOpacity=".48" /><stop offset="1" stopColor="#d9dfff" stopOpacity=".76" /></linearGradient>
      <radialGradient id="halo"><stop stopColor="#8799ff" stopOpacity=".34" /><stop offset="1" stopColor="#8799ff" stopOpacity="0" /></radialGradient>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#a5b5ff" opacity=".24" /></pattern>
    </defs>
    <path d="M115 0h415v232H115z" fill="url(#dots)" />
    <ellipse cx="360" cy="116" rx="170" ry="122" fill="url(#halo)" />
    <g stroke="url(#orbits)" transform="rotate(-29 355 115)">{[41, 62, 83, 104, 125, 146, 167, 188, 209, 230].map((rx, i) => <ellipse key={rx} cx="355" cy="115" rx={rx} ry={21 + i * 9} />)}</g>
    <g stroke="#c4d0ff" strokeWidth="1.4"><path d="M405 43v16m-8-8h16M244 160v12m-6-6h12M473 150v12m-6-6h12" /></g>
    <circle cx="321" cy="70" r="4" fill="#dbe3ff" /><circle cx="452" cy="91" r="3" fill="#b7c6ff" /><circle cx="283" cy="192" r="3" fill="#b7c6ff" />
  </svg>
}

const filters = ['All items', 'Waiting on us', 'Waiting on client'] as const
function CallCard({ onOpen, countdown, time }: { onOpen: () => void; countdown: string; time: string }) {
  return <Card surface="hero" className="relative isolate overflow-hidden">
    <OrbitalArt />
    <div className="relative px-5 py-6 sm:px-7">
      <div className="flex flex-wrap items-center gap-2.5"><span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9edff] dark:bg-[#222] dark:text-[#eee] px-2.5 py-1 text-xs font-extrabold tracking-wide text-[#293ca6]"><Icon name="video" size={14} /> NEXT CLIENT CALL</span><span className="flex items-center gap-1.5 font-semibold text-[#f0f3ff]"><Icon name="clock" size={15} />{countdown}</span></div>
      <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.035em] sm:text-[30px]">{client} check-in</h2>
      <p className="mt-1 text-[#f0f3ff]">Today at {time} <span className="mx-1" aria-hidden="true">·</span> Sophie Chen and the Relay team</p>
      <figure className="mt-3 md:max-w-[50%]"><figcaption className="text-sm">Last thing {client} said, 25 minutes ago</figcaption><blockquote className="mt-1 font-bold">{touchpoints[0].detail}</blockquote></figure>
      <Button variant="light" className="mt-4" onClick={onOpen}>Open call prep <Icon name="arrow" size={16} /></Button>
    </div>
  </Card>
}

const touchpoints: { initials: string; title: string; text: string; detail: string; color: string }[] = [
  { initials: 'SC', title: 'Sophie Chen sent a message', text: 'Northstar Studio · 25 minutes ago', detail: '“Can we bring the launch forward a week? Let’s walk through what’s ready on our call.”', color: 'bg-[#eae4ff] text-[#583699] dark:bg-[#1d1633] dark:text-[#c3adf5]' },
  { initials: 'MR', title: 'Mia added a project update', text: 'Northstar Studio · 1 hour ago', detail: 'The revised homepage concepts are ready for internal review.', color: 'bg-[#dff3ed] text-[#236550] dark:bg-[#0e271f] dark:text-[#84d5bb]' },
  { initials: 'JL', title: 'Jordan updated a proposal', text: 'Northstar Studio · 2 hours ago', detail: 'Phase two now includes campaign templates and social assets.', color: 'bg-[#e8eeff] text-[#3248a2] dark:bg-[#151c35] dark:text-[#a7b9ff]' },
]

function Heading({ eyebrow, title, after, children }: { eyebrow: string; title: string; after?: ReactNode; children: ReactNode }) {
  return <div><p className="text-xs font-extrabold tracking-[.14em] text-muted uppercase">{eyebrow}</p><div className="mt-1.5 flex items-center gap-2.5"><h1 className="font-display text-[32px] leading-[1.15] font-extrabold tracking-[-.045em] sm:text-[38px]">{title}</h1>{after}</div><div className="mt-2 text-muted">{children}</div></div>
}

function Home({ work, showCall, select, countdown, time, editor, moment }: { work: Work[]; showCall: () => void; select: (item: Work) => void; countdown: string; time: string; editor: boolean; moment: Date }) {
  const [filter, setFilter] = useState<string>('All items')
  const queue = work.filter(item => (item.due === 'Today' || item.due === 'Overdue') && !item.done)
  const metrics = [
    { label: 'Needs attention', filter: 'All items', icon: 'bolt', tint: 'bg-team text-brand', note: 'Open items for today' },
    { label: 'Waiting on us', filter: 'Waiting on us', icon: 'clock', tint: 'bg-team text-team-ink', note: 'Our team moves next' },
    { label: 'Waiting on client', filter: 'Waiting on client', icon: 'clients', tint: 'bg-client text-client-ink', note: 'Client moves next' },
  ] as const
  return <div className="grid gap-5">
    <div className="flex flex-wrap items-end justify-between gap-3 pb-0.5">
      <Heading eyebrow="Workspace overview" title="Hello, Alex."  after={<Mascot className="size-12 sm:size-14" />}>{editor ? 'Here’s what needs your attention across Projects and Clients.' : 'Here’s what needs your attention today.'}</Heading>
      <span className="mb-0.5 inline-flex min-h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 font-semibold text-muted"><Icon name="calendar" size={16} />{new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(moment)}</span>
    </div>
    <CallCard onOpen={showCall} countdown={countdown} time={time} />
    <div className="grid gap-3.5 sm:grid-cols-3">{metrics.map(metric => <button type="button" aria-pressed={filter === metric.filter} key={metric.label} onClick={() => setFilter(metric.filter)} className="min-w-0 rounded-xl text-left">
      <Card className="flex h-full items-start justify-between gap-2 p-4 hover:border-brand"><span><span className="block font-bold">{metric.label}</span><span className="my-1 block font-display text-[30px] leading-none font-extrabold tracking-tight">{queue.filter(item => matchesFilter(item, metric.filter)).length}</span><span className="block text-sm text-muted">{metric.note}</span></span><span className={`grid size-9 shrink-0 place-items-center rounded-lg ${metric.tint}`}><Icon name={metric.icon} size={17} /></span></Card>
    </button>)}</div>
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(270px,1fr)]">
      <Card>
        <div className="grid gap-2 border-b border-line px-4 pt-4 pb-2 sm:px-5">
          <div><h2 className="font-display text-lg font-extrabold tracking-tight">Attention queue</h2><p className="mt-0.5 text-muted">See what needs action and who moves next.</p></div>
          <Tabs options={filters} value={filter} onChange={setFilter} label="Attention queue filters" />
        </div>
        <div role="tabpanel" aria-label={filter}>{queue.some(item => matchesFilter(item, filter)) ? <ul>{queue.filter(item => matchesFilter(item, filter)).map(item => <TableRow key={item.id} item={item} onOpen={select} />)}</ul> : <Empty title="Nothing waiting here">There are no open items in this view.</Empty>}</div>
      </Card>
      <Card>
        <div className="border-b border-line px-4 py-4 sm:px-5"><h2 className="font-display text-lg font-extrabold tracking-tight">Recent activity</h2><p className="mt-0.5 text-muted">Updates from across your workspace.</p></div>
        <ul className="divide-y divide-line px-4 sm:px-5">{touchpoints.slice(0, editor ? 2 : 3).map(entry => <li key={entry.title} className="flex items-start gap-2.5 py-3.5">
          <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${entry.color}`}>{entry.initials}</span><div><p className="font-bold leading-snug">{entry.title}</p><p className="mt-1 text-sm text-muted">{entry.text}</p>{entry.initials === 'SC' && <p className="mt-2 leading-snug text-muted">{entry.detail}</p>}</div>
        </li>)}</ul>
        <div className="border-t border-line px-3 py-1"><Button variant="quiet" onClick={showCall}>View client brief <Icon name="arrow" size={15} /></Button></div>
      </Card>
    </div>
  </div>
}

function CallPrep({ work, editor, countdown, time, select, go, visibleAreas }: { work: Work[]; editor: boolean; countdown: string; time: string; select: (item: Work) => void; go: (page: Page) => void; visibleAreas: readonly typeof areas[number][] }) {
  const records = work.filter(item => item.account === client)
  const latest = touchpoints[0]
  return <div className="grid gap-5">
    <div><Button variant="quiet" className="-ml-3" onClick={() => go('Clients')}><Icon name="back" size={16} /> Back to clients</Button>
    <div className="mt-2 flex flex-wrap items-end justify-between gap-3"><Heading eyebrow="Client call prep" title={client}>Launch check-in with Sophie Chen and the Relay team</Heading><span className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-team px-3 font-bold text-team-ink"><Icon name="video" size={17} />{countdown} · {time}</span></div></div>
    <Card surface="tint" className="p-4 sm:p-5">
      <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-brand"><Icon name="chat" /></span><div><h2 className="font-display font-extrabold tracking-tight text-team-ink">Last thing the client said</h2><blockquote className="mt-1.5 font-display text-lg font-extrabold tracking-tight sm:text-[21px]">{latest.detail}</blockquote><p className="mt-1.5 text-muted">Sophie Chen · Email · 25 minutes ago</p></div></div>
    </Card>
    {editor && <Alert icon="clients">Editor preview: this brief includes only Projects and Clients.</Alert>}
    <div className="grid items-start gap-4 xl:grid-cols-2">{(['team', 'client'] as const).map(owner => {
      const pending = records.filter(item => item.owner === owner && !item.done)
      return <Card key={owner}><div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-4 sm:px-5"><h2 className="font-display text-lg font-extrabold">{status[owner].text}</h2><Tag value={owner} /></div>{pending.length ? <ul>{pending.map(item => <TableRow key={item.id} item={item} onOpen={select} />)}</ul> : <Empty title="All clear">Nothing is waiting here.</Empty>}</Card>
    })}</div>
    <h2 className="font-display text-xl font-extrabold tracking-tight">Workspace context</h2>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{visibleAreas.map(area => <Card key={area.name} className="grid content-start gap-3 p-4">
      <div className="flex items-center gap-2.5"><AreaIcon area={area.name} /><h3 className="font-display font-extrabold">{area.name}</h3></div>
      {records.filter(item => item.area === area.name).map(item => <button key={item.id} type="button" onClick={() => select(item)} className="min-h-11 rounded-md py-1.5 text-left hover:text-brand"><span className="block font-bold">{item.title}</span><span className="mt-1 block leading-snug text-muted">{item.detail}</span></button>)}
    </Card>)}</div>
  </div>
}

function AreaPage({ area, work, select, showCall }: { area: Area; work: Work[]; select: (item: Work) => void; showCall: () => void }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<string>('All items')
  const items = work.filter(item => item.area === area && matchesFilter(item, filter) && `${item.title} ${item.account}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="grid gap-5">
    <Heading eyebrow="Workspace" title={area}>{areaFor(area).description}</Heading>
    {area === 'Clients' && <Card className="flex flex-wrap items-center justify-between gap-3 p-4"><div className="flex items-center gap-3"><AreaIcon area="Clients" /><div><h2 className="font-display font-extrabold">{client}</h2><p className="text-muted">Sophie Chen · Primary contact</p></div></div><Button variant="primary" onClick={showCall}>Open client brief <Icon name="arrow" size={16} /></Button></Card>}
    <Card><div className="grid gap-3 border-b border-line p-4 sm:px-5"><div className="max-w-md"><Input label={`Search ${area.toLowerCase()}`} placeholder="Search by item or client" value={query} onChange={e => setQuery(e.target.value)} /></div><Tabs options={filters} value={filter} onChange={setFilter} label={`${area} filters`} /></div>
      <div role="tabpanel" aria-label={filter}>{items.length ? <ul>{items.map(item => <TableRow key={item.id} item={item} onOpen={select} />)}</ul> : <Empty title="No matching items">Try another search or ownership filter.</Empty>}</div>
    </Card>
  </div>
}

function DesignSystem({ open, dark }: { open: (item: Work) => void; dark: boolean }) {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('Overview')
  const [notice, setNotice] = useState(false)
  const palette = dark ? [['Ink', '#F2F2F2'], ['Canvas', '#000000'], ['Surface', '#0A0A0A'], ['Our team', '#1A1C36'], ['Client', '#2B1F0A'], ['Resolved', '#0D2619']] : [['Ink', '#172039'], ['Canvas', '#F5F7FB'], ['Relay blue', '#2E49D9'], ['Our team', '#EDF0FF'], ['Client', '#FFF1DB'], ['Resolved', '#E2F6ED']]
  const specimens: { title: string; node: ReactNode }[] = [
    { title: 'Button', node: <div className="flex flex-wrap gap-2"><Button variant="primary" onClick={() => setNotice(!notice)}>Toggle alert</Button><Button onClick={() => { setQuery(''); setTab('Overview'); setNotice(false) }}>Reset examples</Button></div> },
    { title: 'Input', node: <Input label="Search example" placeholder="Search by item or client" value={query} onChange={e => setQuery(e.target.value)} /> },
    { title: 'Table row', node: <ul className="rounded-lg border border-line"><TableRow item={initial[0]} onOpen={open} /></ul> },
    { title: 'Status tag', node: <div className="flex flex-wrap gap-2"><Tag value="team" /><Tag value="client" /><Tag value="done" /></div> },
    { title: 'Card', node: <Card className="p-4"><p className="font-display font-extrabold">Project summary</p><p className="mt-1 text-muted">A contained surface for related information.</p></Card> },
    { title: 'Tabs', node: <><Tabs options={['Overview', 'Updates']} value={tab} onChange={setTab} label="Example tabs" /><p role="tabpanel" aria-label={tab} className="mt-2 text-muted">{tab === 'Overview' ? 'This is the overview panel.' : 'Recent changes appear here.'}</p></> },
    { title: 'Empty state', node: <Empty title="Nothing waiting here">New items will appear in this list.</Empty> },
    { title: 'Alert', node: <Alert icon={notice ? 'check' : 'alert'}><span role="status">{notice ? 'The example action succeeded.' : 'This demo uses fictional workspace data.'}</span></Alert> },
  ]
  return <div className="grid gap-5"><Heading eyebrow="Relay foundations" title="Design system">The shared colours, typography, spacing, and components used throughout Relay.</Heading>
    <Card className="p-5"><h2 className="font-display text-lg font-extrabold">Colour</h2><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">{palette.map(([name, hex]) => <div key={name}><div className="h-14 rounded-lg border border-line" style={{ backgroundColor: hex }} /><p className="mt-2 font-bold">{name}</p><p className="text-muted">{hex}</p></div>)}</div></Card>
    <div className="grid gap-4 md:grid-cols-2"><Card className="p-5"><h2 className="mb-3 font-display text-lg font-extrabold">Type scale</h2><p className="font-display text-[38px] font-extrabold">Display · 38</p><p className="font-display text-2xl font-extrabold">Heading · 24</p><p className="font-display text-lg font-extrabold">Section · 18</p><p className="mt-2 text-muted">Body · 14</p><p className="mt-2 text-xs font-bold text-muted">Compact label · 12</p></Card>
    <Card className="p-5"><h2 className="mb-3 font-display text-lg font-extrabold">Spacing</h2><div className="grid gap-2">{[4, 8, 12, 16, 20, 24, 32].map(n => <div key={n} className="flex items-center gap-3"><span className="h-3 rounded-sm bg-brand" style={{ width: n * 3 }} /><span>{n}px</span></div>)}</div></Card></div>
    <h2 className="font-display text-xl font-extrabold">Core components</h2><div className="grid gap-4 md:grid-cols-2">{specimens.map(example => <Card key={example.title} className="p-4"><h3 className="mb-3 font-display font-extrabold">{example.title}</h3>{example.node}</Card>)}</div>
  </div>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current!
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])
  return <dialog ref={ref} aria-labelledby={id} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-[#111a2e]/55 dark:backdrop:bg-black/80">
    <div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-2"><h2 id={id} className="font-display text-xl font-extrabold tracking-tight">{title}</h2><Button className="w-11 px-0" aria-label="Close dialog" onClick={close}><Icon name="close" /></Button></div>{children}</div>
  </dialog>
}

const slug = (page: Page) => page.toLowerCase().replace(' ', '-')
const pages: Page[] = ['Home', ...areas.map(area => area.name), 'Call prep', 'Design system']
const fromHash = () => pages.find(page => `#${slug(page)}` === location.hash) ?? 'Home'

export default function App() {
  const [page, setPage] = useState<Page>(fromHash)
  const [editor, setEditor] = useState(() => new URLSearchParams(location.search).get('role') === 'editor')
  const [menu, setMenu] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('relay-theme', dark ? 'dark' : 'light') } catch {}
  }, [dark])
  const [work, setWork] = useState(initial)
  const [selected, setSelected] = useState<number | null>(null)
  const [search, setSearch] = useState(false)
  const [query, setQuery] = useState('')
  const [now, setNow] = useState(Date.now)
  const [callAt] = useState(() => Date.now() + 600000)
  const headingRef = useRef<HTMLElement>(null)
  const visibleAreas = editor ? areas.slice(0, 2) : areas
  const visibleWork = work.filter(item => visibleAreas.some(area => area.name === item.area))
  const active = visibleWork.find(item => item.id === selected)
  const time = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(callAt)
  const mins = Math.ceil((callAt - now) / 60000)
  const countdown = mins > 0 ? `In ${mins} min` : mins === 0 ? 'Starting now' : 'Call time passed'

  useEffect(() => {
    const sync = () => { setPage(fromHash()); setMenu(false); setSelected(null) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function go(next: Page) {
    if (fromHash() !== next) location.hash = slug(next)
    setPage(next)
    setMenu(false)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0 })
      headingRef.current?.focus({ preventScroll: true })
    })
  }
  function select(item: Work) { setSelected(item.id) }
  function openSearch() { setQuery(''); setSearch(true) }
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 15000)
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !e.repeat && selected === null) { e.preventDefault(); setQuery(''); setSearch(true) }
    }
    window.addEventListener('keydown', shortcut)
    return () => { clearInterval(timer); window.removeEventListener('keydown', shortcut) }
  }, [selected])
  const nav = (label: Page, icon: IconName) => <button key={label} type="button" aria-current={page === label || (page === 'Call prep' && label === 'Clients') ? 'page' : undefined} onClick={() => go(label)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left font-semibold ${page === label || (page === 'Call prep' && label === 'Clients') ? 'bg-brand text-white dark:bg-[#242424]' : 'text-muted hover:bg-canvas hover:text-ink dark:hover:bg-hover'}`}><Icon name={icon} />{label}</button>
  return <div className="min-h-screen lg:grid lg:grid-cols-[224px_minmax(0,1fr)]">
    <aside id="workspace-nav" className={`topo relative ${menu ? 'flex' : 'hidden'} flex-col border-b border-line bg-surface text-ink lg:sticky lg:top-0 lg:flex lg:h-dvh lg:overflow-y-auto lg:border-b-0`}>
      <div className="flex min-h-17 items-center gap-3 border-b border-line px-5"><span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white"><Icon name="logo" size={23} /></span><span className="font-display text-[23px] font-extrabold tracking-[-.07em]">relay<span className="text-brand">.</span></span><Button variant="quiet" className="ml-auto w-11 px-0 lg:hidden" aria-label="Close navigation" onClick={() => { setMenu(false); document.getElementById('mobile-nav-toggle')?.focus() }}><Icon name="close" /></Button></div>
      <nav aria-label="Workspace navigation" className="grid gap-1 px-3.5 pt-5">
        <p className="mb-1 px-3 text-xs font-bold tracking-[.14em] text-muted">WORKSPACE</p>
        {nav('Home', 'home')}
        {visibleAreas.map(area => nav(area.name, area.icon))}
        <div className="my-3 border-t border-line" />
        <p className="mb-1 px-3 text-xs font-bold tracking-[.14em] text-muted">RESOURCES</p>
        {nav('Design system', 'system')}
      </nav>
      <div className="mt-auto px-3.5 pt-6 pb-3.5"><div className="flex items-center gap-2.5 rounded-lg border border-line bg-canvas px-3 py-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#dfe6ff] text-xs font-extrabold text-[#32478b] dark:bg-[#262626] dark:text-[#e5e5e5]">AM</span><div className="min-w-0"><p className="font-bold">Alex Morgan</p><p className="text-sm text-muted">{editor ? 'Editor preview' : 'Studio lead'}</p></div></div></div>
    </aside>
    <div className="min-w-0">
      <header className="topo relative flex min-h-17 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line bg-surface px-3 py-2 sm:px-7">
        <div className="flex min-w-0 items-center gap-2.5"><Button id="mobile-nav-toggle" variant="secondary" className="w-11 px-0 lg:hidden" aria-expanded={menu} aria-controls="workspace-nav" aria-label="Toggle navigation" onClick={() => { if (!menu) requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('#workspace-nav button')?.focus()); setMenu(!menu) }}><Icon name="menu" /></Button><span className="hidden font-semibold text-muted sm:inline">Relay Studio</span><Icon name="right" size={14} className="hidden text-muted sm:block" /><span className="font-bold">{page}</span></div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Button onClick={openSearch} aria-label="Search workspace (Control or Command K)" className="w-11 px-0 text-muted sm:w-auto sm:px-3"><Icon name="search" size={16} /><span className="hidden sm:inline">Search</span><kbd className="ml-2 hidden rounded border border-line bg-canvas px-1.5 py-0.5 font-sans text-xs text-muted md:inline">⌘ K</kbd></Button>
          <Button onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'} className="w-11 px-0 text-muted"><Icon name={dark ? 'sun' : 'moon'} size={17} /></Button>
          <label className="relative inline-flex min-h-11 items-center rounded-lg border border-line bg-surface font-bold"><span className="sr-only">Preview workspace role</span><Icon name="clients" size={16} className="pointer-events-none absolute left-3 hidden text-brand sm:block" /><select value={editor ? 'editor' : 'lead'} onChange={e => { setEditor(e.target.value === 'editor'); setSelected(null); if (e.target.value === 'editor' && (page === 'Finance' || page === 'Hiring' || page === 'Sales')) go('Home') }} className="min-h-11 appearance-none rounded-lg pr-8 pl-3 sm:pl-9"><option value="lead">Studio lead</option><option value="editor">Editor</option></select><Icon name="down" size={14} className="pointer-events-none absolute right-2.5 text-muted" /></label>
        </div>
      </header>
      <main ref={headingRef} tabIndex={-1} className="mx-auto max-w-[1460px] px-3 py-5 outline-none sm:px-7 sm:py-7 xl:px-8">
        {editor && page !== 'Call prep' && <Alert className="mb-4" icon="clients"><strong>Editor view.</strong> You have access to Projects and Clients only.</Alert>}
        {page === 'Home' ? <Home work={visibleWork} showCall={() => go('Call prep')} select={select} time={time} countdown={countdown} editor={editor} moment={new Date(now)} /> : page === 'Call prep' ? <CallPrep work={visibleWork} go={go} select={select} time={time} countdown={countdown} editor={editor} visibleAreas={visibleAreas} /> : page === 'Design system' ? <DesignSystem open={select} dark={dark} /> : visibleAreas.some(area => area.name === page) ? <AreaPage key={page} area={page} work={visibleWork} select={select} showCall={() => go('Call prep')} /> : <Card><Empty title={`${page} isn’t part of your workspace`}>Choose Home, Projects or Clients from the navigation.</Empty></Card>}
        <footer className="mt-6 border-t border-line py-3 text-sm text-muted">Relay Studio · Your Workspace Space</footer>
      </main>
    </div>
    {search && <Modal title="Search workspace" close={() => setSearch(false)}><Input label="Find an item or client" placeholder="Try Northstar or invoice" autoFocus value={query} onChange={e => setQuery(e.target.value)} /><div className="mt-3 max-h-[48dvh] overflow-auto">{query.trim() && client.toLowerCase().includes(query.trim().toLowerCase()) && <Button variant="quiet" onClick={() => { setSearch(false); go('Call prep') }}>{client} client brief <Icon name="arrow" size={16} /></Button>}{(() => {
      const matches = visibleWork.filter(item => `${item.title} ${item.account} ${item.area}`.toLowerCase().includes(query.trim().toLowerCase()))
      return matches.length ? <ul>{matches.map(item => <TableRow key={item.id} item={item} onOpen={item => { setSearch(false); select(item) }} />)}</ul> : <Empty title="No matching work items">Try a different term.</Empty>
    })()}</div></Modal>}
    {active && <Modal title={active.title} close={() => setSelected(null)}><div className="flex flex-wrap items-center gap-2"><AreaIcon area={active.area} /><span className="text-muted">{active.area} · {active.account} · {active.due}</span><Tag value={active.done ? 'done' : active.owner} /></div><p className="my-4 leading-relaxed">{active.detail}</p><div className="flex flex-wrap gap-2"><Button variant="primary" onClick={() => setWork(current => current.map(item => item.id === active.id ? { ...item, done: !item.done } : item))}><Icon name={active.done ? 'back' : 'check'} size={17} />{active.done ? 'Reopen item' : 'Mark resolved'}</Button>{!active.done && <Button onClick={() => setWork(current => current.map(item => item.id === active.id ? { ...item, owner: item.owner === 'team' ? 'client' : 'team' } : item))}>Move to {active.owner === 'team' ? 'client' : 'our team'}</Button>}</div><p className="mt-3 text-muted" role="status">{active.done ? 'This item is resolved.' : status[active.owner].text}. Changes apply to this demo session.</p></Modal>}
  </div>
}
