# 字帖生成器（前端）

运行要求：已安装 Node.js 和 npm

安装并运行：

```bash
npm install
npm run dev
```

功能：
- 实时预览字帖
- Canvas 绘制田字格/米字格
- 支持上传自定义字体（.ttf/.otf）
- 多页 PDF 导出

说明：
- 默认按单字填充每格（中文字符逐格排列）。
- 支持页面尺寸、列数、每页行数与线条颜色调整。
- 项目不再使用 `html2canvas`，仅使用 `jspdf` 导出 Canvas 内容。
