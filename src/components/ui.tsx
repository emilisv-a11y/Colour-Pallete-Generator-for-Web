import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { HexColorPicker } from 'react-colorful'
import { normalizeHex } from '../lib/color'
import { Icon } from './Icon'
import { Dialog, DialogClose, DialogContent, DialogTitle } from './tremor/Dialog'
import { cx } from './tremor/utils'

/* ---------- Toasts ---------- */

const ToastCtx = createContext<(msg: string) => void>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([])
  const show = useCallback((msg: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t.slice(-2), { id, msg }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200)
  }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <Icon name="check" size={16} /> {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)

export function useCopy() {
  const toast = useToast()
  return useCallback(
    async (text: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const ta = document.createElement('textarea')
        ta.value = text
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        ta.remove()
      }
      toast(`Copied ${label ?? text}`)
    },
    [toast],
  )
}

/* ---------- Modal (Tremor Dialog on Radix: focus trap, Escape, click outside) ---------- */

export function Modal({
  title,
  onClose,
  children,
  wide,
  footer,
}: {
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
  footer?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        ref={ref}
        aria-describedby={undefined}
        className={cx('modal flex max-h-[calc(100dvh-32px)] flex-col gap-0 overflow-hidden p-0', wide ? 'max-w-3xl' : 'max-w-lg')}
        // like before: focus the first field, not the close button
        onOpenAutoFocus={(e) => {
          const first = ref.current?.querySelector<HTMLElement>('.modal-body input, .modal-body select, .modal-body textarea, .modal-body button, .modal-foot button')
          if (first) {
            e.preventDefault()
            first.focus()
          }
        }}
      >
        <header className="flex items-center justify-between gap-4 px-6 pt-5 pb-1">
          <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
          <DialogClose asChild>
            <button type="button" className="icon-btn modal-close -mr-2" aria-label="Close">
              <Icon name="x" />
            </button>
          </DialogClose>
        </header>
        <div className="modal-body flex flex-col gap-4 overflow-auto px-6 pt-3 pb-6">{children}</div>
        {footer && <footer className="modal-foot flex justify-end gap-2 border-t border-gray-200 px-6 py-3 dark:border-gray-800">{footer}</footer>}
      </DialogContent>
    </Dialog>
  )
}

/* ---------- Popover (click-outside to close) ---------- */

export function Popover({
  onClose,
  children,
  className = '',
  style,
}: {
  onClose: () => void
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    // defer so the click that opened the popover doesn't close it
    const t = setTimeout(() => document.addEventListener('pointerdown', onDown), 0)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  return (
    <div ref={ref} className={`popover ${className}`} style={style} onKeyDown={(e) => e.stopPropagation()}>
      {children}
    </div>
  )
}

/* ---------- Colour input: picker + text field ---------- */

export function ColorField({ value, onChange, label }: { value: string; onChange: (hex: string) => void; label?: string }) {
  const [text, setText] = useState(value.toUpperCase())
  const [focused, setFocused] = useState(false)
  // keep text in sync when value changes externally (but not while typing)
  const shown = focused ? text : value.toUpperCase()
  return (
    <div className="color-field">
      <HexColorPicker color={value} onChange={(h) => onChange(h.toLowerCase())} />
      <label className="field">
        {label && <span className="field-label">{label}</span>}
        <span className="color-text">
          <span className="chip" style={{ background: value }} />
          <input
            value={shown}
            spellCheck={false}
            aria-label={label ?? 'Colour value'}
            onFocus={() => {
              setText(value.toUpperCase())
              setFocused(true)
            }}
            onBlur={() => setFocused(false)}
            onChange={(e) => {
              setText(e.target.value)
              const hex = normalizeHex(e.target.value)
              if (hex) onChange(hex)
            }}
          />
        </span>
      </label>
    </div>
  )
}

/* ---------- Code block ---------- */

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const copy = useCopy()
  return (
    <div className="code-block">
      <button className="btn btn-small code-copy" onClick={() => copy(code, label ?? 'code')}>
        <Icon name="copy" size={14} /> Copy
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { id: T; label: string }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className={value === o.id ? 'on' : ''} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
