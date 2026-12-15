import { useEffect, useId, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react'

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'sign' }) {
  return <button type={type} className={'ttc-button ' + className} data-variant={variant} {...props} />
}
type Field = { label: string; hint?: string; error?: string }
function FieldLabel({ label, id, error, hint, children }: Field & { id: string; children: ReactNode }) {
  return (
    <div className="ttc-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {(error || hint) && (
        <small id={id + '-help'} role={error ? 'alert' : undefined}>
          {error || hint}
        </small>
      )}
    </div>
  )
}
export function TextField({
  label,
  hint,
  error,
  id,
  ...props
}: Field & InputHTMLAttributes<HTMLInputElement>) {
  const uid = useId()
  const key = id ?? uid
  return (
    <FieldLabel id={key} label={label} hint={hint} error={error}>
      <input
        id={key}
        aria-invalid={!!error}
        aria-describedby={hint || error ? key + '-help' : undefined}
        {...props}
      />
    </FieldLabel>
  )
}
export function Select({
  label,
  hint,
  error,
  id,
  ...props
}: Field & SelectHTMLAttributes<HTMLSelectElement>) {
  const uid = useId()
  const key = id ?? uid
  return (
    <FieldLabel id={key} label={label} hint={hint} error={error}>
      <select
        id={key}
        aria-invalid={!!error}
        aria-describedby={hint || error ? key + '-help' : undefined}
        {...props}
      />
    </FieldLabel>
  )
}
type Choice = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: string }
export function Checkbox({ label, ...props }: Choice) {
  return (
    <label className="ttc-choice">
      <input type="checkbox" {...props} />
      {label}
    </label>
  )
}
export function Switch({ label, ...props }: Choice) {
  return (
    <label className="ttc-choice">
      <input type="checkbox" role="switch" {...props} />
      {label}
    </label>
  )
}

export type Panel = { label: string; content: ReactNode }
export function Tabs({
  label,
  items,
  defaultIndex = 0,
}: {
  label: string
  items: Panel[]
  defaultIndex?: number
}) {
  const id = useId()
  const [value, set] = useState(defaultIndex)
  const active = items[value] ? value : 0
  const tablist = useRef<HTMLDivElement>(null)
  return (
    <div className="ttc-tabs">
      <div role="tablist" aria-label={label} ref={tablist}>
        {items.map(({ label }, index) => (
          <button
            key={index}
            id={id + '-tab' + index}
            role="tab"
            type="button"
            aria-controls={id + '-panel' + index}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => set(index)}
            onKeyDown={(event) => {
              const n = items.length
              const target: Record<string, number> = {
                ArrowLeft: (active + n - 1) % n,
                ArrowRight: (active + 1) % n,
                Home: 0,
                End: n - 1,
              }
              if (Object.hasOwn(target, event.key)) {
                event.preventDefault()
                const next = target[event.key]
                set(next)
                tablist.current?.querySelectorAll('button')[next]?.focus()
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {items.map(({ content }, i) => (
        <div
          key={i}
          id={id + '-panel' + i}
          role="tabpanel"
          hidden={active !== i}
          aria-labelledby={id + '-tab' + i}
          tabIndex={0}
        >
          {content}
        </div>
      ))}
    </div>
  )
}

export function Accordion({ items }: { items: Panel[] }) {
  return (
    <div className="ttc-accordion">
      {items.map(({ label, content }, i) => (
        <details key={i}>
          <summary>
            {label}
            <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8">
              <path fill="#EC1D24" d="M0 1.41 1.41 0 6 4.58 10.59 0 12 1.41 6 7.41Z" />
            </svg>
          </summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  )
}

export function Dialog({
  open,
  onClose,
  title,
  children,
  className = '',
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const node = ref.current!
    if (open) node.showModal()
    else node.close()
    return () => node.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className={'ttc-dialog ' + className}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div>
        <div className="ttc-dialog-heading">
          <strong id={id}>{title}</strong>
          <button type="button" aria-label="Close" onClick={onClose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
              <path d="M3 3L17 17M17 3L3 17" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export function TextArea({
  label,
  hint,
  error,
  id,
  rows = 4,
  ...props
}: Field & import('react').TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const uid = useId()
  const key = id ?? uid
  return (
    <FieldLabel id={key} label={label} hint={hint} error={error}>
      <textarea
        rows={rows}
        id={key}
        aria-invalid={!!error}
        aria-describedby={hint || error ? key + '-help' : undefined}
        {...props}
      />
    </FieldLabel>
  )
}

export function RadioGroup({
  label,
  options,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
}: {
  label: string
  options: { value: string; label: string }[]
  name?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  disabled?: boolean
}) {
  const uid = useId()
  return (
    <fieldset className="ttc-radios" disabled={disabled}>
      <legend>{label}</legend>
      {options.map((item) => (
        <label className="ttc-choice" key={item.value}>
          <input
            type="radio"
            name={name ?? uid}
            value={item.value}
            checked={value === undefined ? undefined : item.value === value}
            defaultChecked={value === undefined ? defaultValue === item.value : undefined}
            onChange={() => onChange?.(item.value)}
          />
          {item.label}
        </label>
      ))}
    </fieldset>
  )
}
