import { FormEvent } from 'react'
import { Button } from '../components/Button'
import { FormField } from '../components/FormField'
import { Filters } from '../types'

type SearchPageProps = {
  filters: Filters
  setFilters: (filters: Filters) => void
  onSubmit: () => void
}

export function SearchPage({ filters, setFilters, onSubmit }: SearchPageProps) {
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
