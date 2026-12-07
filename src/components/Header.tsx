import { useState } from 'react'
import { navigate } from '../navigation'
import { Route } from '../types'

export function Nav({ route }: { route: Route }) {
  return (
    <nav aria-label="Hlavná navigácia" className="nav">
      <button
        className={route === 'search' || route === 'results' ? 'active' : ''}
        aria-current={route === 'search' || route === 'results' ? 'page' : undefined}
        onClick={() => navigate('search')}
      >
        Hľadať mobilitu
      </button>
      <button
        className={route === 'steps' ? 'active' : ''}
        aria-current={route === 'steps' ? 'page' : undefined}
        onClick={() => navigate('steps')}
      >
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
