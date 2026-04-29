import jsPDF from 'jspdf'

export async function exportCanvasToPDF(canvas, filename = 'zitie.pdf', pageWidth=900, pageHeight=1200){
  const dpr = window.devicePixelRatio || 1
  const imgW = canvas.width / dpr
  const imgH = canvas.height / dpr
  const pages = Math.ceil(imgH / pageHeight)

  const pdf = new jsPDF({unit:'px', format:[pageWidth, pageHeight]})

  const tmpCanvas = document.createElement('canvas')
  tmpCanvas.width = pageWidth * dpr
  tmpCanvas.height = pageHeight * dpr
  const tctx = tmpCanvas.getContext('2d')
  tctx.scale(dpr, dpr)

  for(let p=0;p<pages;p++){
    // draw portion of big canvas onto tmp
    tctx.clearRect(0,0,pageWidth,pageHeight)
    const sx = 0
    const sy = p * pageHeight * dpr
    const sw = pageWidth * dpr
    const sh = pageHeight * dpr
    tctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, pageWidth, pageHeight)
    const dataUrl = tmpCanvas.toDataURL('image/png')
    if(p>0) pdf.addPage()
    pdf.addImage(dataUrl, 'PNG', 0, 0, pageWidth, pageHeight)
  }

  pdf.save(filename)
}
