import React, {useRef, useImperativeHandle, forwardRef, useEffect} from 'react'

const GridCanvas = forwardRef(function GridCanvas({text, fontFamily, fontSize, gridType, cols=4, rowsPerPage=8, pageWidth=900, pageHeight=1200, strokeColor='#d1d5db'}, ref){
  const canvasRef = useRef(null)

  useImperativeHandle(ref, ()=>({
    getCanvas: ()=> canvasRef.current
  }))

  useEffect(()=>{
    draw()
  },[text, fontFamily, fontSize, gridType, cols, rowsPerPage, pageWidth, pageHeight, strokeColor])

  function draw(){
    const canvas = canvasRef.current
    if(!canvas) return
    const dpr = window.devicePixelRatio || 1
    const width = pageWidth
    const safeCols = Math.max(1, cols)
    const safeRows = Math.max(1, rowsPerPage)

    // Compute cell size by both page width and page height so preview matches paper ratio.
    const paddingX = 40
    const paddingY = 56
    const maxCellW = Math.floor((width - paddingX * 2) / safeCols)
    const maxCellH = Math.floor((pageHeight - paddingY * 2) / safeRows)
    // Keep grids visually lighter so Tianzige does not feel oversized.
    const gridFillRatio = 0.86
    const cell = Math.max(14, Math.floor(Math.min(maxCellW, maxCellH) * gridFillRatio))
    const gridW = cell * safeCols
    const gridH = cell * safeRows
    const offsetX = Math.floor((width - gridW) / 2)
    const offsetY = Math.floor((pageHeight - gridH) / 2)

    // prepare character list: remove spaces and treat every character as one cell
    const chars = text.replace(/\s+/g, '') .split('')
    const cellsPerPage = safeCols * safeRows
    const pages = Math.max(1, Math.ceil(Math.max(1, chars.length) / cellsPerPage))
    const height = pages * pageHeight

    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = width + 'px'
    canvas.style.height = height + 'px'
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    ctx.clearRect(0,0,width,height)
    ctx.fillStyle = '#f7f2e8'
    ctx.fillRect(0,0,width,height)

    const contentW = gridW

    for(let p=0; p<pages; p++){
      const pageTop = p * pageHeight
      const pageFrameX = 8
      const pageFrameY = pageTop + 8
      const pageFrameW = width - 16
      const pageFrameH = pageHeight - 16

      ctx.fillStyle = '#f3ead9'
      ctx.fillRect(0, pageTop, width, pageHeight)

      ctx.fillStyle = '#fffefb'
      ctx.fillRect(pageFrameX, pageFrameY, pageFrameW, pageFrameH)
      ctx.strokeStyle = 'rgba(171, 149, 123, 0.42)'
      ctx.lineWidth = 1
      ctx.strokeRect(pageFrameX, pageFrameY, pageFrameW, pageFrameH)

      const gridTop = pageTop + offsetY
      const framePadding = 14
      const frameGridX = Math.max(pageFrameX + framePadding, offsetX - 14)
      const frameGridY = Math.max(pageFrameY + framePadding, gridTop - 14)
      const gridFrameW = contentW + 28
      const gridFrameH = gridH + 28

      ctx.fillStyle = '#fff'
      ctx.fillRect(frameGridX, frameGridY, gridFrameW, gridFrameH)
      ctx.strokeStyle = 'rgba(171, 149, 123, 0.3)'
      ctx.lineWidth = 1
      ctx.strokeRect(frameGridX, frameGridY, gridFrameW, gridFrameH)

      ctx.strokeStyle = 'rgba(171, 149, 123, 0.18)'
      ctx.beginPath()
      ctx.moveTo(pageFrameX + 10, pageTop + pageHeight - 4)
      ctx.lineTo(pageFrameX + pageFrameW - 10, pageTop + pageHeight - 4)
      ctx.stroke()
    }

    // draw grid cells and place characters (one character per cell)
    let idx = 0
    for(let p=0;p<pages;p++){
      for(let r=0;r<safeRows;r++){
        for(let c=0;c<safeCols;c++){
          const x = offsetX + c * cell
          const y = p * pageHeight + offsetY + r * cell
          drawCell(ctx,x,y,cell,cell,gridType,strokeColor)
          const ch = chars[idx] || ''
          if(ch){
            ctx.fillStyle = '#1e293b'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            // auto fit font size to cell
            let fsize = fontSize
            ctx.font = `${fsize}px "${fontFamily}", serif`
            const maxW = cell * 0.8
            while(fsize > 8 && ctx.measureText(ch).width > maxW){
              fsize -= 2
              ctx.font = `${fsize}px "${fontFamily}", serif`
            }
            const cx = Math.round(x + cell / 2)
            const cy = Math.round(y + cell / 2)
            ctx.fillText(ch, cx, cy)
          }
          idx++
        }
      }
    }
  }

  function wrapTextInCell(ctx, txt, cx, cy, w, h, size){
    // legacy — no longer used, kept for backward compatibility
    if(!txt) return
    ctx.fillText(txt, cx, cy)
  }

  function drawCell(ctx,x,y,w,h,type,strokeColorValue){
    ctx.save()
    ctx.translate(x,y)
    ctx.strokeStyle = strokeColorValue
    ctx.lineWidth = 1
    ctx.strokeRect(0,0,w,h)
    if(type==='tian'){
      ctx.beginPath(); ctx.moveTo(w/2,0); ctx.lineTo(w/2,h); ctx.moveTo(0,h/2); ctx.lineTo(w,h/2); ctx.stroke()
    }
    if(type==='mi'){
      ctx.beginPath(); ctx.moveTo(w/2,0); ctx.lineTo(w/2,h); ctx.moveTo(0,h/2); ctx.lineTo(w,h/2);
      ctx.moveTo(0,0); ctx.lineTo(w,h); ctx.moveTo(w,0); ctx.lineTo(0,h);
      ctx.stroke()
    }
    ctx.restore()
  }

  return (
    <div className="w-full h-auto flex justify-center">
      <canvas ref={canvasRef} className="border border-[#d8cdbc] rounded-md bg-[#fffefb]" />
    </div>
  )
})

export default GridCanvas
