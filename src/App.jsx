import React, {useState, useRef, useEffect} from 'react'
import Controls from './components/Controls'
import GridCanvas from './components/GridCanvas'
import Preview from './components/Preview'
import { loadFontFromFile } from './utils/fontLoader'
import { exportCanvasToPDF } from './utils/pdfExport'

export default function App(){
  const [text, setText] = useState('天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏')
  const [fontFamily, setFontFamily] = useState('Noto Serif SC')
  const [fontUrl, setFontUrl] = useState(null)
  const [gridType, setGridType] = useState('tian')
  const canvasRef = useRef(null)
  const [cellMm, setCellMm] = useState(15)
  const [marginMm, setMarginMm] = useState(15)
  const [pageWidth, setPageWidth] = useState(Math.round(210 * 96 / 25.4))
  const [pageHeight, setPageHeight] = useState(Math.round(297 * 96 / 25.4))
  const [strokeColor, setStrokeColor] = useState('#b0bec5')
  const [tracingMode, setTracingMode] = useState(false)
  const [tracingColor, setTracingColor] = useState('#f4a28a')
  const [theme, setTheme] = useState('light')

  useEffect(()=>{
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('app-theme') || 'light'
    setTheme(savedTheme)
    applyTheme(savedTheme)
  }, [])

  useEffect(()=>{
    if(fontUrl){
      const name = `userfont-${Date.now()}`
      loadFontFromFile(name, fontUrl).then(()=>{
        setFontFamily(name)
      })
    }
  },[fontUrl])

  function applyTheme(t) {
    if (t === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    localStorage.setItem('app-theme', t)
  }

  function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    applyTheme(newTheme)
  }

  return (
    <div className="app-container px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-5">
        <header className="hero-shell panel-reveal">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-top-bar">
            <div>
              <p className="hero-kicker">CALLIGRAPHY WORKSPACE</p>
              <h1 className="hero-title">字帖生成器</h1>
            </div>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === 'light' ? '切换到深色' : '切换到浅色'}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
          <p className="hero-subtitle">把输入内容快速转为高质量练字网格，支持字体切换、网格类型调整与 PDF 导出。</p>
          <div className="hero-meta">
            <span className="meta-chip">实时预览</span>
            <span className="meta-chip">版式可控</span>
            <span className="meta-chip">一键导出</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <div className="lg:col-span-1 panel panel-reveal controls-panel">
            <div className="panel-title-wrap">
              <h2 className="panel-title">参数控制</h2>
              <span className="panel-note">调整后自动刷新</span>
            </div>
            <div className="controls-scroll">
          <Controls
            text={text}
            setText={setText}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
            setFontUrl={setFontUrl}
            gridType={gridType}
            setGridType={setGridType}
            cellMm={cellMm}
            setCellMm={setCellMm}
            marginMm={marginMm}
            setMarginMm={setMarginMm}
            pageWidth={pageWidth}
            setPageWidth={setPageWidth}
            pageHeight={pageHeight}
            setPageHeight={setPageHeight}
            strokeColor={strokeColor}
            setStrokeColor={setStrokeColor}
            tracingMode={tracingMode}
            setTracingMode={setTracingMode}
            tracingColor={tracingColor}
            setTracingColor={setTracingColor}
            onExport={async () => {
              const exportCanvas = await canvasRef.current?.renderForExport()
              if (exportCanvas) exportCanvasToPDF(exportCanvas, 'zitie.pdf', pageWidth, pageHeight)
            }}
          />
            </div>
          </div>

          <div className="lg:col-span-2 panel panel-reveal preview-panel">
            <div className="panel-title-wrap">
              <h3 className="panel-title">实时预览</h3>
              <span className="panel-note">滚动查看完整页面</span>
            </div>
            <Preview pageWidth={pageWidth}>
              <GridCanvas
                ref={canvasRef}
                text={text}
                fontFamily={fontFamily}
                gridType={gridType}
                cellMm={cellMm}
                marginMm={marginMm}
                pageWidth={pageWidth}
                pageHeight={pageHeight}
                strokeColor={strokeColor}
                tracingMode={tracingMode}
                tracingColor={tracingColor}
              />
            </Preview>
          </div>
        </div>
      </div>
    </div>
  )
}
