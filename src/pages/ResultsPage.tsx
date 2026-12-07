import { EmptyState } from '../components/EmptyState'
import { MobilityCard } from '../components/MobilityCard'
import { Mobility } from '../data'
import { navigate } from '../navigation'

export function ResultsPage({ results, onReset }: { results: Mobility[]; onReset: () => void }) {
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
