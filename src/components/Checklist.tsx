type ChecklistProps = {
  items: string[]
  checked: boolean[]
  onToggle: (index: number) => void
  invalidIndex?: number
}

export function Checklist({ items, checked, onToggle, invalidIndex }: ChecklistProps) {
  return (
    <div className="checklist">
      {items.map((item, index) => (
        <div className="check-row" key={item}>
          <input id={`check-${index}`} type="checkbox" checked={checked[index]} onChange={() => onToggle(index)} />
          <label htmlFor={`check-${index}`}>{item}</label>
          {invalidIndex === index && <span className="invalid">Nesplnené</span>}
        </div>
      ))}
    </div>
  )
}
