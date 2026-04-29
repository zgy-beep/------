import React, { useState, useRef, useEffect, useCallback } from 'react'

/**
 * CustomSelect — fully styled dropdown with optgroup support.
 * Props:
 *   value       — current selected value
 *   onChange    — (value) => void
 *   options     — [{ value, label, group? }]
 *   groups      — optional [{ label, values[] }] — used to build optgroup dividers
 *   placeholder — shown when no value
 *   className   — extra class on root
 */
export default function CustomSelect({ value, onChange, options, placeholder = '请选择', className = '' }) {
  const [open, setOpen] = useState(false)
  const [focusedIdx, setFocusedIdx] = useState(-1)
  const rootRef = useRef(null)
  const listRef = useRef(null)

  const selected = options.find(o => o.value === value)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    function onPointerDown(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Scroll focused option into view
  useEffect(() => {
    if (!open || focusedIdx < 0) return
    const el = listRef.current?.querySelectorAll('[role="option"]')[focusedIdx]
    el?.scrollIntoView({ block: 'nearest' })
  }, [focusedIdx, open])

  const flatOptions = options.filter(o => !o.isGroup)

  function handleKeyDown(e) {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault()
        setOpen(true)
        setFocusedIdx(flatOptions.findIndex(o => o.value === value))
      }
      return
    }
    if (e.key === 'Escape') { setOpen(false); return }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setFocusedIdx(i => Math.min(i + 1, flatOptions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setFocusedIdx(i => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (focusedIdx >= 0) { onChange(flatOptions[focusedIdx].value); setOpen(false) }
    }
  }

  function handleSelect(val) {
    onChange(val)
    setOpen(false)
  }

  // Build list items, inserting group headers
  const rows = []
  let lastGroup = null
  for (const opt of options) {
    if (opt.isGroup) {
      rows.push(<li key={`g-${opt.label}`} className="csel-group-label">{opt.label}</li>)
      lastGroup = opt.label
    } else {
      const idx = flatOptions.indexOf(opt)
      rows.push(
        <li
          key={opt.value}
          role="option"
          aria-selected={opt.value === value}
          className={`csel-option ${opt.value === value ? 'csel-option-selected' : ''} ${idx === focusedIdx ? 'csel-option-focused' : ''}`}
          onPointerDown={() => handleSelect(opt.value)}
          onMouseEnter={() => setFocusedIdx(idx)}
        >
          {opt.label}
        </li>
      )
    }
  }

  return (
    <div
      ref={rootRef}
      className={`csel-root ${className}`}
      tabIndex={0}
      role="combobox"
      aria-expanded={open}
      aria-haspopup="listbox"
      onKeyDown={handleKeyDown}
      onFocus={() => {}}
    >
      <div className={`csel-trigger ${open ? 'csel-trigger-open' : ''}`} onPointerDown={e => { e.preventDefault(); setOpen(o => !o) }}>
        <span className={`csel-value ${!selected ? 'csel-placeholder' : ''}`}>
          {selected ? selected.label : placeholder}
        </span>
        <svg className={`csel-arrow ${open ? 'csel-arrow-open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      {open && (
        <ul ref={listRef} className="csel-list" role="listbox">
          {rows}
        </ul>
      )}
    </div>
  )
}
