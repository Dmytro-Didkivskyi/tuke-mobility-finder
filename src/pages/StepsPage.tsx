import { Checklist } from '../components/Checklist'
import { applicationSteps } from '../data'

export function StepsPage({ checked, setChecked }: { checked: boolean[]; setChecked: (value: boolean[]) => void }) {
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
