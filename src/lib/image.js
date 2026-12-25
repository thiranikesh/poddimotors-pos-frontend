/** Makes a picture small enough for bills and returns it as a PNG data address. */
export async function shrinkImage(file, maxSize = 400) {
  const picture = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(picture.width, picture.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(picture.width * scale)
  canvas.height = Math.round(picture.height * scale)
  canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/png')
}
