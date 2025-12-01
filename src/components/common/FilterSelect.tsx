import { ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

type Option = {
  label: string
  value: string
}

type FilterSelectProps = {
  label: string
  value: string
  options: Option[]
  onChange: (value: string) => void
}

const FilterSelect = ({ label, value, options, onChange }: FilterSelectProps) => {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const active = useMemo(
    () => options.find((option) => option.value === value) ?? options[0],
    [options, value],
  )

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="filter-select" ref={containerRef}>
      <span className="filter-select__label">{label}:</span>
      <button
        type="button"
        className="filter-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label} filter`}
        onClick={() => setOpen((state) => !state)}
      >
        {active?.label ?? '—'}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ul className="filter-select__menu" role="listbox">
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                className="filter-select__option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value)
                  setOpen(false)
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export type { Option }
export default FilterSelect
