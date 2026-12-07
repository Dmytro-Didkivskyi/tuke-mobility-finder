export type Mobility = {
  id: string
  name: string
  country: string
  city: string
  field: string
  level: 'Bakalárske' | 'Inžinierske' | 'Doktorandské'
  semester: string
  duration: string
  problematic?: boolean
}

export const mobilities: Mobility[] = [
  { id: 'a', name: 'Universidad de Granada', country: 'Španielsko', city: 'Granada', field: 'Informatika', level: 'Inžinierske', semester: 'Zimný 2027', duration: '1 semester' },
  { id: 'b', name: 'University of Oulu', country: 'Fínsko', city: 'Oulu', field: 'Informatika', level: 'Inžinierske', semester: 'Zimný 2027', duration: '1 semester', problematic: true },
  { id: 'c', name: 'Universidade do Porto', country: 'Portugalsko', city: 'Porto', field: 'Informatika', level: 'Inžinierske', semester: 'Zimný 2027', duration: '1 semester' },
  { id: 'd', name: 'Technische Universität Wien', country: 'Rakúsko', city: 'Viedeň', field: 'Strojárstvo', level: 'Bakalárske', semester: 'Letný 2027', duration: '1 semester' },
  { id: 'e', name: 'Politecnico di Milano', country: 'Taliansko', city: 'Miláno', field: 'Architektúra', level: 'Inžinierske', semester: 'Zimný 2027', duration: '1 semester' },
  { id: 'f', name: 'Tallinn University of Technology', country: 'Estónsko', city: 'Tallinn', field: 'Informatika', level: 'Bakalárske', semester: 'Letný 2027', duration: '1 semester' },
  { id: 'g', name: 'Czech Technical University', country: 'Česko', city: 'Praha', field: 'Stavebníctvo', level: 'Doktorandské', semester: 'Zimný 2027', duration: '1 semester' },
  { id: 'h', name: 'Université de Lille', country: 'Francúzsko', city: 'Lille', field: 'Elektrotechnika', level: 'Inžinierske', semester: 'Letný 2027', duration: '1 semester' },
  { id: 'i', name: 'Hochschule München', country: 'Nemecko', city: 'Mníchov', field: 'Ekonomika', level: 'Bakalárske', semester: 'Zimný 2027', duration: '1 semester' },
]

export const applicationSteps = [
  'Overiť vhodný odbor a predmety',
  'Pripraviť Learning Agreement',
  'Overiť termín prihlášky',
]

export const requirements = [
  'Overiť vhodný odbor',
  'Overiť dostupné predmety',
  'Kontaktovať koordinátora',
]
