export type CompressOptions = {
  quality?: number // 0..1
  type?: 'image/jpeg' | 'image/webp' | 'image/png'
}

export function useImageCompress() {
  async function compressImage(file: File, opts: CompressOptions = {}): Promise<Blob> {
    const quality = opts.quality ?? 0.82
    const type = opts.type ?? 'image/jpeg'

    const img = await loadImageFromFile(file)
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height

    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

    const blob: Blob = await new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Failed to compress'))), type, quality)
    })

    return blob
  }

  function loadImageFromFile(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file)
      const img = new Image()
      img.onload = () => {
        URL.revokeObjectURL(url)
        resolve(img)
      }
      img.onerror = (e) => {
        URL.revokeObjectURL(url)
        reject(e)
      }
      img.src = url
    })
  }

  return { compressImage }
}
