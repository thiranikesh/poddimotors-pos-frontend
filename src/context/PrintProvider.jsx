import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PrintContext } from './contexts'

const MM_PER_PIXEL = 25.4 / 96

const PAPER = {
  THERMAL_80MM: {
    width: '80mm',
    // The paper roll is cut to the length of the receipt.
    page: (area) => `size: 80mm ${Math.ceil(area.offsetHeight * MM_PER_PIXEL) + 4}mm; margin: 0;`,
  },
  A4: { width: '186mm', page: () => 'size: A4 portrait; margin: 12mm;' },
}

/** Prints one document through the browser, without the rest of the page. */
export function PrintProvider({ children }) {
  const [job, setJob] = useState(null)
  const area = useRef(null)

  useEffect(() => {
    if (!job) return
    let current = true
    const style = document.createElement('style')
    const finish = () => setJob(null)
    const start = async () => {
      const images = [...area.current.querySelectorAll('img')]
      await Promise.all([document.fonts.ready, ...images.map((image) => image.decode().catch(() => {}))])
      if (!current) return
      style.textContent = `@page { ${PAPER[job.format].page(area.current)} }`
      document.head.append(style)
      document.body.classList.add('printing')
      window.addEventListener('afterprint', finish, { once: true })
      window.print()
    }
    start()
    return () => {
      current = false
      window.removeEventListener('afterprint', finish)
      document.body.classList.remove('printing')
      style.remove()
    }
  }, [job])

  const print = useCallback((content, format) => setJob({ content, format }), [])

  return (
    <PrintContext value={print}>
      {children}
      {job &&
        createPortal(
          <div ref={area} className="print-area" style={{ width: PAPER[job.format].width }}>
            {job.content}
          </div>,
          document.body,
        )}
    </PrintContext>
  )
}
