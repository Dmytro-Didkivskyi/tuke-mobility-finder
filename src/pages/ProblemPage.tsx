import { Button } from '../components/Button'
import { Checklist } from '../components/Checklist'
import { WarningBox } from '../components/WarningBox'
import { Mobility, requirements } from '../data'
import { navigate } from '../navigation'

export function ProblemPage({ mobility }: { mobility: Mobility }) {
  return (
    <main className="content-page">
      <div className="content-column detail">
        <h1>{mobility.name}</h1>
        <p className="subtitle">{mobility.country} · {mobility.duration} · Zimný semester 2027</p>
        <WarningBox />
        <section>
          <h2>Predbežné podmienky</h2>
          <Checklist items={requirements} checked={[false, false, false]} onToggle={() => {}} invalidIndex={2} />
        </section>
        <div className="actions actions--wide">
          <Button onClick={() => { window.location.href = 'mailto:erasmus@tuke.sk' }}>Kontaktovať koordinátora</Button>
          <Button variant="secondary" onClick={() => navigate('results')}>Späť na možnosti</Button>
        </div>
      </div>
    </main>
  )
}
