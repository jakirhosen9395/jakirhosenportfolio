'use client'

import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setProgress(0)
        return
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight))
      setProgress(Math.round(ratio * 100))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div className="fixed inset-x-0 top-16 z-40 h-0.5 bg-border" aria-hidden="true">
      <div
        className="h-full bg-gradient-to-r from-primary to-cyan transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
