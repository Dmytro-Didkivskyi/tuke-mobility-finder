import { useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { mobilities } from './data'
import { idFromHash, navigate, routeFromHash } from './navigation'
import { DetailPage } from './pages/DetailPage'
import { ProblemPage } from './pages/ProblemPage'
import { ResultsPage } from './pages/ResultsPage'
import { SearchPage } from './pages/SearchPage'
import { StepsPage } from './pages/StepsPage'
import { Filters, Route } from './types'

const defaultFilters: Filters = {
  level: 'Inžinierske',
  semester: 'Zimný 2027',
  country: 'Všetky krajiny',
  field: 'Informatika',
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

  const id = idFromHash()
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
      {route === 'search' && <SearchPage filters={filters} setFilters={setFilters} onSubmit={() => navigate('results')} />}
      {route === 'results' && <ResultsPage results={results} onReset={() => navigate('search')} />}
      {route === 'detail' && <DetailPage mobility={mobility} preliminary={preliminary} setPreliminary={setPreliminary} />}
      {route === 'problem' && <ProblemPage mobility={mobility} />}
      {route === 'steps' && <StepsPage checked={steps} setChecked={setSteps} />}
    </div>
  )
}
