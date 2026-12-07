import { Mobility } from '../data'
import { Button } from './Button'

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
