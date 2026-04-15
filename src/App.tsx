import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Slide } from './components/Slide'
import { Navigation } from './components/Navigation'
import { slides } from './slides/slides'

export default function App() {
  const allSlides = useMemo(() => slides, [])
  const [index, setIndex] = useState(0)

  const total = allSlides.length
  const current = allSlides[index]

  const go = (next: number) => {
    setIndex((prev) => {
      const v = prev + next
      if (v < 0) return 0
      if (v >= total) return total - 1
      return v
    })
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [total])

  return (
    <div className="w-screen h-screen overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <Slide key={current.id} slide={current} index={index} total={total} />
      </AnimatePresence>
      <Navigation
        index={index}
        total={total}
        onPrev={() => go(-1)}
        onNext={() => go(1)}
        canPrev={index > 0}
        canNext={index < total - 1}
      />
    </div>
  )
}

