import React, {useState, useRef, useEffect} from 'react'
import Controls from './components/Controls'
import GridCanvas from './components/GridCanvas'
import Preview from './components/Preview'
import { loadFontFromFile } from './utils/fontLoader'
import { exportCanvasToPDF } from './utils/pdfExport'

export default function App(){
  const [text, setText] = useState('汉字练习示例，逐字填充到每格：天地玄黄，宇宙洪荒，日月盈仄，辰宿列张。')
  const [fontFamily, setFontFamily] = useState('Noto Serif SC')
  const [fontUrl, setFontUrl] = useState(null)
  const [fontSize, setFontSize] = useState(48)
  const [gridType, setGridType] = useState('tian')
  const canvasRef = useRef(null)
  const [cols, setCols] = useState(4)
  const [rowsPerPage, setRowsPerPage] = useState(8)
  const [pageWidth, setPageWidth] = useState(900)
  const [pageHeight, setPageHeight] = useState(1200)
  const [strokeColor, setStrokeColor] = useState('#d1d5db')

  useEffect(()=>{
    if(fontUrl){
      const name = `userfont-${Date.now()}`
      loadFontFromFile(name, fontUrl).then(()=>{
        setFontFamily(name)
      })
    }
  },[fontUrl])

  return (
    <div className="app-container px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-5">
        <header className="hero-shell panel-reveal">
          <div className="hero-glow" aria-hidden="true" />
          <p className="hero-kicker">CALLIGRAPHY WORKSPACE</p>
          <h1 className="hero-title">字帖生成器</h1>
          <p className="hero-subtitle">把输入内容快速转为高质量练字网格，支持字体切换、网格类型调整与 PDF 导出。</p>
          <div className="hero-meta">
            <span className="meta-chip">实时预览</span>
            <span className="meta-chip">版式可控</span>
            <span className="meta-chip">一键导出</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          <div className="lg:col-span-1 panel panel-reveal">
            <div className="panel-title-wrap">
              <h2 className="panel-title">参数控制</h2>
              <span className="panel-note">调整后自动刷新</span>
            </div>
          <Controls
            text={text}
            setText={setText}
            fontSize={fontSize}
            setFontSize={setFontSize}
            setFontUrl={setFontUrl}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
            gridType={gridType}
            setGridType={setGridType}
            cols={cols}
            setCols={setCols}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={setRowsPerPage}
            pageWidth={pageWidth}
            setPageWidth={setPageWidth}
            pageHeight={pageHeight}
            setPageHeight={setPageHeight}
            strokeColor={strokeColor}
            setStrokeColor={setStrokeColor}
            onExport={() => {
              const canvas = canvasRef.current?.getCanvas()
              if(canvas) exportCanvasToPDF(canvas, 'zitie.pdf', pageWidth, pageHeight)
            }}
          />
          </div>

          <div className="lg:col-span-2 panel panel-reveal">
            <div className="panel-title-wrap">
              <h3 className="panel-title">实时预览</h3>
              <span className="panel-note">滚动查看完整页面</span>
            </div>
            <Preview>
              <GridCanvas
                ref={canvasRef}
                text={text}
                fontFamily={fontFamily}
                fontSize={fontSize}
                gridType={gridType}
                cols={cols}
                rowsPerPage={rowsPerPage}
                pageWidth={pageWidth}
                pageHeight={pageHeight}
                strokeColor={strokeColor}
              />
            </Preview>
          </div>
        </div>
      </div>
    </div>
  )
}
