import React from 'react'

export default function Preview({children}){
  return (
    <div className="preview-shell w-full">
      <div className="preview-toolbar">
        <span className="preview-chip">纸面预览</span>
        <span className="preview-tip">建议导出前检查分页与边距</span>
      </div>
      <div className="preview-stage">
        <div className="preview-inner canvas-border bg-white p-4 sm:p-6" style={{width:'fit-content'}}>
          {children}
        </div>
      </div>
    </div>
  )
}
