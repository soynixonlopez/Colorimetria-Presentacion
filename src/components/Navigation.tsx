type Props = {
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
}

export function Navigation({ index, total, onPrev, onNext, canPrev, canNext }: Props) {
  const progress = ((index + 1) / total) * 100

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4 pb-4">
        <div className="pointer-events-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="glass shadow-soft group inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/90 transition disabled:opacity-40 disabled:cursor-not-allowed hover:translate-y-[-1px] hover:border-white/20"
              aria-label="Anterior"
            >
              <span className="inline-block transition group-hover:-translate-x-0.5">←</span>
              Anterior
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className="glass shadow-soft group inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/90 transition disabled:opacity-40 disabled:cursor-not-allowed hover:translate-y-[-1px] hover:border-white/20"
              aria-label="Siguiente"
            >
              Siguiente
              <span className="inline-block transition group-hover:translate-x-0.5">→</span>
            </button>
          </div>

          <div className="glass shadow-soft rounded-full px-4 py-3 text-sm font-semibold text-white/80">
            {index + 1}/{total}
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-400 via-white/70 to-yellow-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

