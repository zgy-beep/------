import React from 'react'

export default function Controls({
  text, setText, fontSize, setFontSize, setFontUrl, fontFamily, setFontFamily, gridType, setGridType,
  cols, setCols, rowsPerPage, setRowsPerPage, pageWidth, setPageWidth, pageHeight, setPageHeight,
  strokeColor, setStrokeColor, onExport
}){

  function handleFontFile(e){
    const f = e.target.files && e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = ()=> setFontUrl(reader.result)
    reader.readAsArrayBuffer(f)
  }

  return (
    <div className="controls space-y-4">
      <label className="control-block block">
        <div className="control-label">输入文字</div>
        <textarea
          value={text}
          onChange={e=>setText(e.target.value)}
          className="textarea-base"
          placeholder="请输入需要练习的汉字内容"
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="control-block">
          <div className="control-label">字号</div>
          <input
            type="range"
            min="20"
            max="140"
            value={fontSize}
            onChange={e=>setFontSize(Number(e.target.value))}
            className="w-full mt-2"
          />
          <div className="control-hint">当前：{fontSize}px</div>
        </div>
        <div className="control-block">
          <div className="control-label">字形</div>
          <select value={fontFamily} onChange={e=>setFontFamily(e.target.value)} className="select-base">
            <option>Noto Serif SC</option>
            <option>serif</option>
            <option>sans-serif</option>
          </select>
          <div className="control-hint">预览：<span style={{fontFamily}} className="ml-2">汉字</span></div>
        </div>
      </div>

      <label className="control-block block">
        <div className="control-label">上传自定义字体（.ttf/.otf）</div>
        <input type="file" accept="font/*,.ttf,.otf" onChange={handleFontFile} className="mt-1 file-soft" />
      </label>

      <div className="control-block">
        <div className="control-label">填充模式</div>
        <div className="control-hint">默认按单字填充每格，输入的全部字符会依次排列。</div>
      </div>

      <div className="control-block pt-3 subtle-divider">
        <div className="control-label">页面设置</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="text-xs control-hint">
            宽度(px)
            <input className="input-base mt-1" value={pageWidth} onChange={e=>setPageWidth(Number(e.target.value))} />
          </label>
          <label className="text-xs control-hint">
            高度(px)
            <input className="input-base mt-1" value={pageHeight} onChange={e=>setPageHeight(Number(e.target.value))} />
          </label>
          <label className="text-xs control-hint">
            列数
            <input className="input-base mt-1" value={cols} onChange={e=>setCols(Number(e.target.value))} />
          </label>
          <label className="text-xs control-hint">
            每页行数
            <input className="input-base mt-1" value={rowsPerPage} onChange={e=>setRowsPerPage(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className="control-block pt-3 subtle-divider">
        <div className="control-label">网格类型</div>
        <div className="mt-2 flex gap-2">
          <button className={`toggle-btn ${gridType==='none'?'toggle-btn-active':''}`} onClick={()=>setGridType('none')}>无</button>
          <button className={`toggle-btn ${gridType==='tian'?'toggle-btn-active':''}`} onClick={()=>setGridType('tian')}>田字格</button>
          <button className={`toggle-btn ${gridType==='mi'?'toggle-btn-active':''}`} onClick={()=>setGridType('mi')}>米字格</button>
        </div>
      </div>

      <div className="control-block">
        <div className="control-label">线条颜色</div>
        <input type="color" value={strokeColor} onChange={e=>setStrokeColor(e.target.value)} className="mt-2 color-picker" />
      </div>

      <div className="pt-1">
        <button onClick={onExport} className="cta-btn">导出 PDF</button>
      </div>
    </div>
  )
}
