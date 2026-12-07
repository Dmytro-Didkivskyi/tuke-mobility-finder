import { Route } from './types'

const routes: Route[] = ['results', 'detail', 'steps', 'problem']

export const routeFromHash = (): Route => {
  const route = window.location.hash.slice(1).split('/')[0]
  return routes.includes(route as Route) ? (route as Route) : 'search'
}

export const idFromHash = (): string | undefined => window.location.hash.split('/')[1]

export function navigate(route: Route, id?: string) {
  window.location.hash = `${route}${id ? `/${id}` : ''}`
  window.scrollTo(0, 0)
}
