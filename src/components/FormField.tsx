type FormFieldProps = {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}

export function FormField({ label, value, options, onChange }: FormFieldProps) {
  const id = `field-${label.toLowerCase().replace(/\s/g, '-')}`
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}
