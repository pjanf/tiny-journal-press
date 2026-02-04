import html2canvas from 'html2canvas'

export async function exportPromptAsImage(
  elementId: string,
  filename: string = 'journal-prompt.png'
): Promise<void> {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 4,
      logging: false,
      useCORS: true,
      allowTaint: true,
    })

    canvas.toBlob((blob) => {
      if (!blob) {
        throw new Error('Failed to create image blob')
      }

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }, 'image/png')
  } catch (error) {
    console.error('Error exporting image:', error)
    throw error
  }
}

export async function exportPromptAsBlob(
  elementId: string
): Promise<Blob> {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  const canvas = await html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: 4,
    logging: false,
    useCORS: true,
    allowTaint: true,
  })

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to create image blob'))
        return
      }
      resolve(blob)
    }, 'image/png')
  })
}
