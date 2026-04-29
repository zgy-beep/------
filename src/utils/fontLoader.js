export async function loadFontFromFile(name, arrayBuffer){
  const blob = new Blob([arrayBuffer])
  const url = URL.createObjectURL(blob)
  const font = new FontFace(name, `url(${url})`)
  await font.load()
  document.fonts.add(font)
  // keep object URL
  return url
}
