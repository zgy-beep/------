import React, { useRef, useImperativeHandle, forwardRef, useEffect } from 'react'

// 1 mm = 96/25.4 px at 96 DPI (CSS pixel standard)
const MM_TO_PX = 96 / 25.4

const GridCanvas = forwardRef(function GridCanvas({
  text,
  fontFamily,
  gridType,
  cellMm = 15,
  marginMm = 15,
  pageWidth = 794,
  pageHeight = 1123,
  strokeColor = '#b0bec5',
  tracingMode = false,
  tracingColor = '#e8c9b0',
}, ref) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => ({
    getCanvas: () => canvasRef.current,
    /** Re-renders at 300 DPI (3.125×) on an offscreen canvas for clean PDF export */
    renderForExport: async () => {
      const EXPORT_SCALE = 300 / 96 // ~3.125× → 300 DPI
      const offscreen = document.createElement('canvas')
      await document.fonts.ready
      draw({ targetCanvas: offscreen, renderScale: EXPORT_SCALE, setStyle: false })
      return offscreen
    },
  }))

  useEffect(() => {
    // Wait for Google Fonts to load before drawing, so Canvas uses the right font
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.load(`500 16px "${fontFamily}"`).then(() => draw()).catch(() => draw())
    } else {
      draw()
    }
  }, [text, fontFamily, gridType, cellMm, marginMm, pageWidth, pageHeight, strokeColor, tracingMode, tracingColor])

  function draw({ targetCanvas, renderScale, setStyle = true } = {}) {
    const canvas = targetCanvas ?? canvasRef.current
    const scale = renderScale ?? (window.devicePixelRatio || 1)
    if (!canvas) return
    // Cell size in px — always square
    const cell = Math.max(10, Math.round(cellMm * MM_TO_PX))
    const margin = Math.round(marginMm * MM_TO_PX)

    // Cols and rows derived from page size and margin
    const cols = Math.max(1, Math.floor((pageWidth - margin * 2) / cell))
    const rows = Math.max(1, Math.floor((pageHeight - margin * 2) / cell))

    // Center grid on page
    const gridW = cols * cell
    const gridH = rows * cell
    const offsetX = Math.floor((pageWidth - gridW) / 2)
    const offsetY = Math.floor((pageHeight - gridH) / 2)

    const chars = text.replace(/\s+/g, '').split('')
    const cellsPerPage = cols * rows
    const pages = Math.max(1, Math.ceil(Math.max(1, chars.length) / cellsPerPage))
    const totalH = pages * pageHeight

    canvas.width = Math.round(pageWidth * scale)
    canvas.height = Math.round(totalH * scale)
    if (setStyle) {
      canvas.style.width = pageWidth + 'px'
      canvas.style.height = totalH + 'px'
    }

    const ctx = canvas.getContext('2d')
    ctx.scale(scale, scale)
    ctx.clearRect(0, 0, pageWidth, totalH)

    // Draw each page
    for (let p = 0; p < pages; p++) {
      const pageTop = p * pageHeight

      // Page background
      ctx.fillStyle = '#faf8f3'
      ctx.fillRect(0, pageTop, pageWidth, pageHeight)

      // Thin page border
      ctx.save()
      ctx.strokeStyle = 'rgba(180, 165, 140, 0.35)'
      ctx.lineWidth = 1
      ctx.setLineDash([])
      ctx.strokeRect(6, pageTop + 6, pageWidth - 12, pageHeight - 12)
      ctx.restore()

      // Grid area background (white)
      const gridTop = pageTop + offsetY
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(offsetX, gridTop, gridW, gridH)

      // Draw all cell borders
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * cell
          const y = gridTop + r * cell
          drawCell(ctx, x, y, cell, gridType, strokeColor)
        }
      }

      // Place characters
      const startIdx = p * cellsPerPage
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const charIdx = startIdx + r * cols + c
          const ch = chars[charIdx]
          if (!ch) continue

          const x = offsetX + c * cell
          const y = gridTop + r * cell

          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          // Font size = 75% of cell, shrink if too wide
          let fsize = Math.round(cell * 0.75)
          ctx.font = `${fsize}px "${fontFamily}", serif`
          const maxW = cell * 0.82
          while (fsize > 8 && ctx.measureText(ch).width > maxW) {
            fsize -= 1
            ctx.font = `${fsize}px "${fontFamily}", serif`
          }

          if (tracingMode) {
            // Tracing (描红): draw faint character for user to trace over
            ctx.fillStyle = tracingColor
            ctx.globalAlpha = 0.45
          } else {
            ctx.fillStyle = '#1e293b'
            ctx.globalAlpha = 1
          }

          ctx.fillText(ch, Math.round(x + cell / 2), Math.round(y + cell / 2))
          ctx.globalAlpha = 1
        }
      }

      // Page number
      if (pages > 1) {
        ctx.fillStyle = 'rgba(150, 130, 105, 0.55)'
        ctx.font = '11px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'bottom'
        ctx.fillText(`${p + 1} / ${pages}`, pageWidth / 2, pageTop + pageHeight - 10)
      }
    }
  }

  function drawCell(ctx, x, y, size, type, color) {
    ctx.save()
    ctx.translate(x, y)

    // Outer solid border
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.setLineDash([])
    ctx.globalAlpha = 1
    ctx.strokeRect(0, 0, size, size)

    // Inner guide lines — dashed, thinner, softer
    if (type === 'tian' || type === 'mi') {
      // Dash pattern: visible gap ~3-4px on screen
      const dash = Math.max(3, Math.round(size * 0.08))
      const gap = Math.max(2, Math.round(size * 0.06))
      ctx.setLineDash([dash, gap])
      ctx.lineWidth = 0.8
      ctx.globalAlpha = 0.65
      ctx.strokeStyle = color
      ctx.beginPath()
      // Vertical center
      ctx.moveTo(size / 2, 0)
      ctx.lineTo(size / 2, size)
      // Horizontal center
      ctx.moveTo(0, size / 2)
      ctx.lineTo(size, size / 2)
      if (type === 'mi') {
        // Diagonals
        ctx.moveTo(0, 0); ctx.lineTo(size, size)
        ctx.moveTo(size, 0); ctx.lineTo(0, size)
      }
      ctx.stroke()
      ctx.setLineDash([])
      ctx.globalAlpha = 1
    }

    ctx.restore()
  }

  return (
    <div className="w-full h-auto flex justify-center">
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  )
})

export default GridCanvas
