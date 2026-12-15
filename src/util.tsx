import { ArrowMark } from './ArrowMark'
import { asset } from './assets'
import { useState, type ReactNode } from 'react'
import { CheckIcon, CopyIcon, LinkIcon, DownloadSimpleIcon } from '@phosphor-icons/react'

export function Copy({
  value,
  label = 'Copy',
  link = false,
}: {
  value: string
  label?: string
  link?: boolean
}) {
  const [state, set] = useState('')
  const Icon = state === 'Copied' ? CheckIcon : link ? LinkIcon : CopyIcon
  return (
    <button
      className={'copy ' + (link ? 'link-button' : '')}
      aria-live="polite"
      aria-label={state || label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          set('Copied')
        } catch {
          set('Select to copy')
          window.prompt('Copy this text', value)
        }
        setTimeout(() => set(''), 1800)
      }}
    >
      <Icon size={16} aria-hidden />
      <span>{state || label}</span>
    </button>
  )
}
export function Code({ text, heading = 'React · TSX' }: { text: string; heading?: string }) {
  return (
    <div className="codebox">
      <div>
        <span>{heading}</span>
        <Copy value={text} />
      </div>
      <pre tabIndex={0}>
        <code>
          {text
            .split(
              /("[^"\n]*"|'[^'\n]*'|\b(?:import|from|export|return|function|const|true|false|default)\b|<\/?[A-Z]\w*)/g,
            )
            .map((v, i) =>
              i % 2 ? (
                <span
                  className={/^['"]/.test(v) ? 'string' : v.startsWith('<') ? 'tag' : 'keyword'}
                  key={i}
                >
                  {v}
                </span>
              ) : (
                v
              ),
            )}
        </code>
      </pre>
    </div>
  )
}
export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <ArrowMark way="up-right" size={19} />
    </a>
  )
}
export const archive = 'ttc-ui-1.2.0.tgz'
export function Download({ name = archive, children }: { name?: string; children: ReactNode }) {
  return (
    <a className="download" href={asset(name)} download={name}>
      <DownloadSimpleIcon aria-hidden weight="bold" size={18} />
      {children}
    </a>
  )
}
