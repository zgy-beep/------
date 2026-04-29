import jsPDF from 'jspdf'

const MM_TO_PX = 96 / 25.4 // CSS standard: 96 DPI

/**
 * Export a high-DPI canvas (rendered via GridCanvas.renderForExport) to PDF.
 * pageWidthPx / pageHeightPx are the CSS logical page dimensions in pixels.
 */
export async function exportCanvasToPDF(canvas, filename = 'zitie.pdf', pageWidthPx = 794, pageHeightPx = 1123) {
  // The export canvas was rendered at EXPORT_SCALE (300/96 ≈ 3.125×)
  // Derive scale from actual canvas pixel width vs logical page width
  const exportScale = canvas.width / pageWidthPx

  const totalLogicalH = canvas.height / exportScale
  const pages = Math.max(1, Math.round(totalLogicalH / pageHeightPx))

  // Convert CSS px → mm for jsPDF (using mm units = proper print dimensions)
  const widthMm  = pageWidthPx  / MM_TO_PX
  const heightMm = pageHeightPx / MM_TO_PX

  const orientation = widthMm > heightMm ? 'landscape' : 'portrait'
  const pdf = new jsPDF({ unit: 'mm', format: [widthMm, heightMm], orientation })

  // Slice canvas page by page at export resolution
  const sliceW = Math.round(pageWidthPx  * exportScale)
  const sliceH = Math.round(pageHeightPx * exportScale)

  const tmpCanvas = document.createElement('canvas')
  tmpCanvas.width  = sliceW
  tmpCanvas.height = sliceH
  const tctx = tmpCanvas.getContext('2d')
  tctx.imageSmoothingEnabled  = true
  tctx.imageSmoothingQuality  = 'high'

  for (let p = 0; p < pages; p++) {
    tctx.clearRect(0, 0, sliceW, sliceH)
    tctx.drawImage(
      canvas,
      0, p * sliceH, sliceW, sliceH, // source: exact slice from high-res canvas
      0, 0,          sliceW, sliceH  // destination: full tmp canvas
    )

    // PNG preserves sharp grid lines — no JPEG compression artifacts
    const dataUrl = tmpCanvas.toDataURL('image/png')
    if (p > 0) pdf.addPage([widthMm, heightMm], orientation)
    pdf.addImage(dataUrl, 'PNG', 0, 0, widthMm, heightMm, undefined, 'FAST')
  }

  pdf.save(filename)
}
