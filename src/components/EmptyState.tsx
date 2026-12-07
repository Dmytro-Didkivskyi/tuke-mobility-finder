import { Button } from './Button'

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <h2>Nenašli sa žiadne mobility</h2>
      <p>Pre zvolené filtre momentálne nemáme žiadne partnerské univerzity.</p>
      <Button variant="secondary" onClick={onReset}>Upraviť filtre</Button>
    </div>
  )
}
