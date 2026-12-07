import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react'
import { applicationSteps, mobilities, Mobility } from './data'

type Route = 'search' | 'results' | 'detail' | 'steps' | 'problem'
type Filters = { level: string; semester: string; country: string; field: string }

const defaultFilters: Filters = {
  level: 'Inžinierske',
  semester: 'Zimný 2027',
  country: 'Všetky krajiny',
  field: 'Informatika',
}

const routeFromHash = (): Route => {
  const route = window.location.hash.slice(1).split('/')[0]
  return ['results', 'detail', 'steps', 'problem'].includes(route) ? (route as Route) : 'search'
}

function navigate(route: Route, id?: string) {
  window.location.hash = `${route}${id ? `/${id}` : ''}`
  window.scrollTo(0, 0)
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}) {
  return (
    <button className={`button button--${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function Nav({ route }: { route: Route }) {
  return (
    <nav aria-label="Hlavná navigácia" className="nav">
      <button className={route === 'search' || route === 'results' ? 'active' : ''} onClick={() => navigate('search')}>
        Hľadať mobilitu
      </button>
      <button className={route === 'steps' ? 'active' : ''} onClick={() => navigate('steps')}>
        Moje kroky
      </button>
      <a href="mailto:erasmus@tuke.sk">Kontakt na koordinátora</a>
    </nav>
  )
}

export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="header__inner">
        <button className="brand" onClick={() => navigate('search')}>TUKE Mobility Finder</button>
        <button
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Otvoriť navigáciu</span>
          <span aria-hidden="true">Menu</span>
        </button>
        <div id="mobile-nav" className={open ? 'nav-wrap nav-wrap--open' : 'nav-wrap'} onClick={() => setOpen(false)}>
          <Nav route={route} />
        </div>
      </div>
    </header>
  )
}

export function FormField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  const id = `field-${label.toLowerCase().replace(/\s/g, '-')}`
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

export function MobilityCard({ mobility, onOpen }: { mobility: Mobility; onOpen: () => void }) {
  return (
    <article className="mobility-card">
      <div>
        <h2>{mobility.name}</h2>
        <p>{mobility.country} · {mobility.duration}</p>
        <p>Podmienky a termín: overiť</p>
      </div>
      <Button onClick={onOpen}>Otvoriť detail</Button>
    </article>
  )
}

export function Checklist({
  items,
  checked,
  onToggle,
  invalidIndex,
}: {
  items: string[]
  checked: boolean[]
  onToggle: (index: number) => void
  invalidIndex?: number
}) {
  return (
    <div className="checklist">
      {items.map((item, index) => (
        <div className="check-row" key={item}>
          <input id={`check-${index}`} type="checkbox" checked={checked[index]} onChange={() => onToggle(index)} />
          <label htmlFor={`check-${index}`}>{item}</label>
          {invalidIndex === index && <span className="invalid">Nesplnené</span>}
        </div>
      ))}
    </div>
  )
}

export function WarningBox() {
  return (
    <div className="warning-box" role="alert">
      <strong><span aria-hidden="true">▲</span> Jedna z požiadaviek nie je splnená</strong>
      <span>Podrobnosti si over u fakultného koordinátora pred podaním prihlášky</span>
    </div>
  )
}

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <h2>Nenašli sa žiadne mobility</h2>
      <p>Pre zvolené filtre momentálne nemáme žiadne partnerské univerzity.</p>
      <Button variant="secondary" onClick={onReset}>Upraviť filtre</Button>
    </div>
  )
}

function SearchScreen({ filters, setFilters, onSubmit }: { filters: Filters; setFilters: (filters: Filters) => void; onSubmit: () => void }) {
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }
  return (
    <main className="search-page">
      <form className="search-form" onSubmit={submit}>
        <h1>Nájdite svoju mobilitu</h1>
        <FormField label="Stupeň štúdia" value={filters.level} options={['Bakalárske', 'Inžinierske', 'Doktorandské']} onChange={(level) => setFilters({ ...filters, level })} />
        <FormField label="Odbor" value={filters.field} options={['Informatika', 'Strojárstvo', 'Architektúra', 'Stavebníctvo', 'Elektrotechnika', 'Ekonomika']} onChange={(field) => setFilters({ ...filters, field })} />
        <FormField label="Semester" value={filters.semester} options={['Zimný 2027', 'Letný 2027']} onChange={(semester) => setFilters({ ...filters, semester })} />
        <FormField label="Krajina" value={filters.country} options={['Všetky krajiny', 'Španielsko', 'Fínsko', 'Portugalsko', 'Rakúsko', 'Taliansko', 'Estónsko', 'Česko', 'Francúzsko', 'Nemecko', 'Island']} onChange={(country) => setFilters({ ...filters, country })} />
        <Button type="submit">Zobraziť mobility</Button>
      </form>
    </main>
  )
}

function ResultsScreen({ results, onReset }: { results: Mobility[]; onReset: () => void }) {
  return (
    <main className="content-page">
      <div className="content-column">
        <div className="title-row">
          <h1>Dostupné mobility</h1>
          <span>{results.length} {results.length === 1 ? 'výsledok' : 'výsledkov'}</span>
        </div>
        {results.length ? (
          <div className="card-list">
            {results.map((mobility) => (
              <MobilityCard
                key={mobility.id}
                mobility={mobility}
                onOpen={() => navigate(mobility.problematic ? 'problem' : 'detail', mobility.id)}
              />
            ))}
          </div>
        ) : <EmptyState onReset={onReset} />}
      </div>
    </main>
  )
}

function DetailScreen({
  mobility,
  preliminary,
  setPreliminary,
}: {
  mobility: Mobility
  preliminary: boolean[]
  setPreliminary: (value: boolean[]) => void
}) {
  const requirements = ['Overiť vhodný odbor', 'Overiť dostupné predmety', 'Kontaktovať koordinátora']
  return (
    <main className="content-page">
      <div className="content-column detail">
        <h1>{mobility.name}</h1>
        <p className="subtitle">{mobility.country} · {mobility.duration} · Zimný semester 2027</p>
        <section>
          <h2>Predbežné podmienky</h2>
          <Checklist items={requirements} checked={preliminary} onToggle={(index) => setPreliminary(preliminary.map((value, i) => i === index ? !value : value))} />
        </section>
        <div className="actions">
          <Button onClick={() => navigate('steps')}>Uložiť</Button>
          <Button variant="secondary" onClick={() => navigate('steps')}>Moje kroky</Button>
        </div>
      </div>
    </main>
  )
}

function ProblemScreen({ mobility }: { mobility: Mobility }) {
  return (
    <main className="content-page">
      <div className="content-column detail">
        <h1>{mobility.name}</h1>
        <p className="subtitle">{mobility.country} · {mobility.duration} · Zimný semester 2027</p>
        <WarningBox />
        <section>
          <h2>Predbežné podmienky</h2>
          <Checklist items={['Overiť vhodný odbor', 'Overiť dostupné predmety', 'Kontaktovať koordinátora']} checked={[false, false, false]} onToggle={() => {}} invalidIndex={2} />
        </section>
        <div className="actions actions--wide">
          <Button onClick={() => { window.location.href = 'mailto:erasmus@tuke.sk' }}>Kontaktovať koordinátora</Button>
          <Button variant="secondary" onClick={() => navigate('results')}>Späť na možnosti</Button>
        </div>
      </div>
    </main>
  )
}

function StepsScreen({ checked, setChecked }: { checked: boolean[]; setChecked: (value: boolean[]) => void }) {
  const complete = checked.filter(Boolean).length
  return (
    <main className="content-page">
      <div className="content-column detail">
        <h1>Moje kroky</h1>
        <p className="subtitle">Universidad de Granada · Španielsko</p>
        <section>
          <div className="progress-heading">
            <h2>Čo mám urobiť</h2>
            <span>{complete} z {checked.length} hotové</span>
          </div>
          <div className="progress" aria-label={`Dokončené ${complete} z ${checked.length} krokov`}>
            <span style={{ width: `${(complete / checked.length) * 100}%` }} />
          </div>
          <Checklist items={applicationSteps} checked={checked} onToggle={(index) => setChecked(checked.map((value, i) => i === index ? !value : value))} />
        </section>
        <div className="guidance">
          <a href="https://www.tuke.sk" target="_blank" rel="noreferrer">Oficiálne pokyny TUKE</a>
          <p>Termíny a podmienky si over u koordinátora</p>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash)
  const [filters, setFilters] = useState(defaultFilters)
  const [preliminary, setPreliminary] = useState([false, false, false])
  const [steps, setSteps] = useState([false, false, false])

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const id = window.location.hash.split('/')[1]
  const mobility = mobilities.find((item) => item.id === id) ?? mobilities[0]
  const results = useMemo(() => mobilities.filter((item) =>
    item.level === filters.level &&
    item.semester === filters.semester &&
    item.field === filters.field &&
    (filters.country === 'Všetky krajiny' || item.country === filters.country)
  ), [filters])

  return (
    <div className="app">
      <Header route={route} />
      {route === 'search' && <SearchScreen filters={filters} setFilters={setFilters} onSubmit={() => navigate('results')} />}
      {route === 'results' && <ResultsScreen results={results} onReset={() => navigate('search')} />}
      {route === 'detail' && <DetailScreen mobility={mobility} preliminary={preliminary} setPreliminary={setPreliminary} />}
      {route === 'problem' && <ProblemScreen mobility={mobility} />}
      {route === 'steps' && <StepsScreen checked={steps} setChecked={setSteps} />}
    </div>
  )
}
