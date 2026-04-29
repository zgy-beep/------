import React, { useRef, useEffect, useState, useCallback } from 'react'

export default function Preview({ children, pageWidth = 794 }) {
  const stageRef = useRef(null)
  const [scale, setScale] = useState(1)

  const updateScale = useCallback(() => {
    const el = stageRef.current
    if (!el) return
    // 32px = 16px padding × 2
    const available = el.clientWidth - 32
    setScale(Math.min(available / pageWidth, 1))
  }, [pageWidth])

  useEffect(() => {
    updateScale()
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(updateScale)
    ro.observe(el)
    return () => ro.disconnect()
  }, [updateScale])

  const pct = Math.round(scale * 100)

  return (
    <div className="preview-shell" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <div className="preview-toolbar" style={{ flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="preview-chip">纸面预览</span>
          {pct < 100 && (
            <span style={{
              fontSize: '0.68rem', fontWeight: 600, padding: '0.15rem 0.45rem',
              borderRadius: '999px', background: 'var(--bg-muted)',
              color: 'var(--ink-soft)', border: '1px solid var(--line-soft)'
            }}>{pct}%</span>
          )}
        </div>
        <span className="preview-tip">滚动查看完整页面 · 导出前请检查分页</span>
      </div>
      <div className="preview-stage" ref={stageRef}>
        {/* CSS zoom shrinks both visual and layout size, so container fits exactly */}
        <div className="preview-inner canvas-border bg-white" style={{ zoom: scale, flexShrink: 0 }}>
          {children}
        </div>
      </div>
    </div>
  )
}
