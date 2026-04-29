import React, { useState } from 'react'
import CustomSelect from './CustomSelect'

// Paper sizes at 96 DPI. 1mm = 96/25.4 ≈ 3.7795 px
const MM_TO_PX = 96 / 25.4
const PAPER_PRESETS = [
  { label: 'A4 纵向 (210×297mm)',      w: Math.round(210 * MM_TO_PX), h: Math.round(297 * MM_TO_PX) },
  { label: 'A4 横向 (297×210mm)',      w: Math.round(297 * MM_TO_PX), h: Math.round(210 * MM_TO_PX) },
  { label: 'A3 纵向 (297×420mm)',      w: Math.round(297 * MM_TO_PX), h: Math.round(420 * MM_TO_PX) },
  { label: 'A5 纵向 (148×210mm)',      w: Math.round(148 * MM_TO_PX), h: Math.round(210 * MM_TO_PX) },
  { label: 'B5 纵向 (176×250mm)',      w: Math.round(176 * MM_TO_PX), h: Math.round(250 * MM_TO_PX) },
  { label: 'Letter 纵向 (216×279mm)', w: Math.round(216 * MM_TO_PX), h: Math.round(279 * MM_TO_PX) },
  { label: '自定义…',                  w: null, h: null },
]

// Font options for CustomSelect
const FONT_OPTIONS = [
  { value: '__g1', label: '书法字体', isGroup: true },
  { value: 'Ma Shan Zheng',         label: '楷书 · 马善政楷' },
  { value: 'ZCOOL XiaoWei',         label: '行楷 · 小薇体' },
  { value: 'Zhi Mang Xing',         label: '行书 · 志茽行' },
  { value: 'Liu Jian Mao Cao',      label: '草书 · 刘建毛草' },
  { value: 'Long Cang',             label: '篆隶 · 龙藏体' },
  { value: 'ZCOOL QingKe HuangYou', label: '手写 · 黄油体' },
  { value: '__g2', label: '通用字体', isGroup: true },
  { value: 'Noto Serif SC', label: '宋体 · Noto Serif SC' },
  { value: 'serif',         label: '衬线 serif' },
  { value: 'sans-serif',    label: '黑体 sans-serif' },
]

// Paper options for CustomSelect (value = index string)
const PAPER_OPTION_LIST = PAPER_PRESETS.map((p, i) => ({ value: String(i), label: p.label }))
const CELL_PRESETS = [12, 15, 20, 25]

const QUICK_TEMPLATES = [
  {
    id: 'kid-entry',
    name: '幼儿启蒙',
    desc: '格子大，便于控笔和结构感知',
    page: { w: Math.round(210 * MM_TO_PX), h: Math.round(297 * MM_TO_PX) },
    cellMm: 20,
    marginMm: 16,
    gridType: 'tian',
    strokeColor: '#b8c4ce',
  },
  {
    id: 'school-standard',
    name: '小学规范',
    desc: '常用练字模板，平衡密度与可读性',
    page: { w: Math.round(210 * MM_TO_PX), h: Math.round(297 * MM_TO_PX) },
    cellMm: 15,
    marginMm: 14,
    gridType: 'tian',
    strokeColor: '#aebcca',
  },
  {
    id: 'adult-copy',
    name: '成人临帖',
    desc: '更密布局，适合细节打磨',
    page: { w: Math.round(210 * MM_TO_PX), h: Math.round(297 * MM_TO_PX) },
    cellMm: 12,
    marginMm: 12,
    gridType: 'mi',
    strokeColor: '#a6b8c6',
  },
]

// Tracing color presets
const TRACING_COLORS = [
  { hex: '#f4a28a', label: '珊瑚红' },
  { hex: '#e8c9b0', label: '米棕' },
  { hex: '#a8c8e8', label: '淡蓝' },
  { hex: '#b8d8b0', label: '竹青' },
  { hex: '#d0b8e8', label: '薰衣紫' },
  { hex: '#c8c8c8', label: '浅灰' },
]

export default function Controls({
  text, setText,
  fontFamily, setFontFamily, setFontUrl,
  gridType, setGridType,
  cellMm, setCellMm,
  marginMm, setMarginMm,
  pageWidth, setPageWidth,
  pageHeight, setPageHeight,
  strokeColor, setStrokeColor,
  tracingMode, setTracingMode,
  tracingColor, setTracingColor,
  onExport,
}) {
  const [customPage, setCustomPage] = useState(false)

  function handleFontFile(e) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => setFontUrl(reader.result)
    reader.readAsArrayBuffer(f)
  }

  function handlePaperPreset(val) {
    const idx = Number(val)
    const p = PAPER_PRESETS[idx]
    if (p.w === null) {
      setCustomPage(true)
    } else {
      setCustomPage(false)
      setPageWidth(p.w)
      setPageHeight(p.h)
    }
  }

  function applyTemplate(template) {
    setCustomPage(false)
    setPageWidth(template.page.w)
    setPageHeight(template.page.h)
    setCellMm(template.cellMm)
    setMarginMm(template.marginMm)
    setGridType(template.gridType)
    setStrokeColor(template.strokeColor)
  }

  const activeTemplateId = QUICK_TEMPLATES.find(t =>
    t.page.w === pageWidth &&
    t.page.h === pageHeight &&
    t.cellMm === cellMm &&
    t.marginMm === marginMm &&
    t.gridType === gridType &&
    t.strokeColor.toLowerCase() === String(strokeColor).toLowerCase()
  )?.id

  const currentPresetIdx = customPage
    ? PAPER_PRESETS.length - 1
    : (() => {
        const idx = PAPER_PRESETS.findIndex(p => p.w === pageWidth && p.h === pageHeight)
        return idx === -1 ? PAPER_PRESETS.length - 1 : idx
      })()

  // Auto-compute cols/rows for display
  const cell = Math.round(cellMm * MM_TO_PX)
  const margin = Math.round(marginMm * MM_TO_PX)
  const infoCols = Math.max(1, Math.floor((pageWidth - margin * 2) / cell))
  const infoRows = Math.max(1, Math.floor((pageHeight - margin * 2) / cell))

  return (
    <div className="controls">
      
      {/* Section 1: Quick Templates */}
      <div className="controls-section">
        <div className="section-header">
          <h3 className="section-title">一键模板</h3>
          <p className="section-hint">快速切换预设</p>
        </div>
        <div className="template-grid">
          {QUICK_TEMPLATES.map(t => (
            <button
              key={t.id}
              className={`template-card ${activeTemplateId === t.id ? 'template-card-active' : ''}`}
              onClick={() => applyTemplate(t)}
              aria-pressed={activeTemplateId === t.id}
            >
              <span className="template-name">{t.name}</span>
              <span className="template-desc">{t.desc}</span>
              <span className="template-meta">{t.cellMm}mm · {t.gridType === 'tian' ? '田字格' : '米字格'}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Section 2: Text Input */}
      <div className="controls-section">
        <label className="control-block block">
          <div className="control-label">输入文字</div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            className="textarea-base"
            placeholder="请输入需要练习的汉字内容"
          />
        </label>
      </div>

      {/* Section 3: Font & Font File */}
      <div className="controls-section">
        <div className="section-header">
          <h3 className="section-title">字体设置</h3>
        </div>
        <div className="control-block">
          <div className="control-label">字形</div>
          <select value={fontFamily} onChange={e => setFontFamily(e.target.value)} className="select-base mt-1">
            <optgroup label="书法字体">
              <option value="Ma Shan Zheng">楷书 · 马善政楷</option>
              <option value="ZCOOL XiaoWei">行楷 · 小薇体</option>
              <option value="Zhi Mang Xing">行书 · 志莽行</option>
              <option value="Liu Jian Mao Cao">草书 · 刘建毛草</option>
              <option value="Long Cang">篆隶 · 龙藏体</option>
              <option value="ZCOOL QingKe HuangYou">手写 · 黄油体</option>
            </optgroup>
            <optgroup label="通用字体">
              <option value="Noto Serif SC">宋体 · Noto Serif SC</option>
              <option value="serif">衬线 serif</option>
              <option value="sans-serif">黑体 sans-serif</option>
            </optgroup>
          </select>
          <div className="control-hint mt-1">预览：<span style={{ fontFamily }} className="ml-1 text-sm">汉字</span></div>
        </div>
        <label className="control-block mt-2 block">
          <div className="control-label">自定义字体</div>
          <input type="file" accept="font/*,.ttf,.otf" onChange={handleFontFile} className="mt-2 file-soft" />
        </label>
      </div>

      {/* Section 4: Grid & Layout */}
      <div className="controls-section">
        <div className="section-header">
          <h3 className="section-title">网格设置</h3>
        </div>
        
        <div className="control-block">
          <div className="control-label">网格类型</div>
          <div className="mt-2 flex gap-2">
            {[['none', '无格'], ['tian', '田字格'], ['mi', '米字格']].map(([v, l]) => (
              <button key={v} className={`toggle-btn ${gridType === v ? 'toggle-btn-active' : ''}`} onClick={() => setGridType(v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="control-block mt-3">
          <div className="control-label">格子大小</div>
          <div className="mt-2 space-y-2">
            <div className="flex gap-2 flex-wrap">
              {CELL_PRESETS.map(v => (
                <button key={v} className={`toggle-btn text-xs ${cellMm === v ? 'toggle-btn-active' : ''}`} onClick={() => setCellMm(v)}>{v}mm</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <input type="range" min="10" max="35" step="1" value={cellMm} onChange={e => setCellMm(Number(e.target.value))} className="flex-1" />
              <span className="control-hint w-14 text-right font-medium">{cellMm} mm</span>
            </div>
          </div>
        </div>

        <div className="control-block mt-3">
          <div className="control-label">线条颜色</div>
          <div className="flex items-center gap-2 mt-2">
            <input type="color" value={strokeColor} onChange={e => setStrokeColor(e.target.value)} className="color-picker" />
            <span className="control-hint text-xs">{strokeColor}</span>
          </div>
        </div>

        {/* Tracing mode */}
        <div className="mt-3">
          <div className={`tracing-row ${tracingMode ? 'active' : ''}`}>
            <div className="tracing-label">
              <strong>描红练习</strong>
              <small>字迹显示为淡色，可拏看描红</small>
            </div>
            <label className="switch" aria-label="描红模式">
              <input
                type="checkbox"
                checked={tracingMode}
                onChange={e => setTracingMode(e.target.checked)}
              />
              <span className="switch-track" />
            </label>
          </div>
          {tracingMode && (
            <div className="tracing-color-row">
              <span className="control-label text-xs">描红颜色</span>
              <div className="tracing-color-swatches">
                {TRACING_COLORS.map(c => (
                  <button
                    key={c.hex}
                    className={`color-swatch ${tracingColor === c.hex ? 'selected' : ''}`}
                    style={{ background: c.hex }}
                    title={c.label}
                    onClick={() => setTracingColor(c.hex)}
                    aria-label={c.label}
                  />
                ))}
                <input
                  type="color"
                  value={tracingColor}
                  onChange={e => setTracingColor(e.target.value)}
                  className="color-picker"
                  title="自定义颜色"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Section 5: Paper Settings */}
      <div className="controls-section">
        <div className="section-header">
          <h3 className="section-title">页面设置</h3>
        </div>
        
        <div className="control-block">
          <div className="control-label">纸张规格</div>
          <CustomSelect
            className="mt-1"
            value={String(currentPresetIdx)}
            onChange={handlePaperPreset}
            options={PAPER_OPTION_LIST}
          />
        </div>

        {(customPage || currentPresetIdx === PAPER_PRESETS.length - 1) && (
          <div className="control-block mt-2">
            <div className="control-label text-xs">自定义尺寸 (px)</div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <label className="text-xs control-hint">宽<input className="input-base mt-1" value={pageWidth} onChange={e => setPageWidth(Number(e.target.value))} /></label>
              <label className="text-xs control-hint">高<input className="input-base mt-1" value={pageHeight} onChange={e => setPageHeight(Number(e.target.value))} /></label>
            </div>
          </div>
        )}

        <div className="control-block mt-3">
          <div className="control-label">页边距</div>
          <div className="flex items-center gap-3 mt-2">
            <input type="range" min="5" max="30" step="1" value={marginMm} onChange={e => setMarginMm(Number(e.target.value))} className="flex-1" />
            <span className="control-hint w-14 text-right font-medium">{marginMm} mm</span>
          </div>
        </div>

        <div className="info-chip mt-2">
          自动排列：{infoCols} 列 × {infoRows} 行 = <strong>{infoCols * infoRows}</strong> 格/页
        </div>
      </div>

      {/* Section 6: Export */}
      <div className="controls-section">
        <button onClick={onExport} className="cta-btn">导出 PDF</button>
      </div>

    </div>
  )
}
