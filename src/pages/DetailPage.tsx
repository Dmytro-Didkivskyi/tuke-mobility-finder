import { Button } from '../components/Button'
import { Checklist } from '../components/Checklist'
import { Mobility, requirements } from '../data'
import { navigate } from '../navigation'

type DetailPageProps = {
  mobility: Mobility
  preliminary: boolean[]
  setPreliminary: (value: boolean[]) => void
}

export function DetailPage({ mobility, preliminary, setPreliminary }: DetailPageProps) {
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
