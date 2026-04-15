import { motion } from 'framer-motion'
import type { SlideContent } from '../slides/slides'

type Props = {
  slide: SlideContent
  index: number
  total: number
}

const pageVariants = {
  initial: { opacity: 0, y: 18, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -14, filter: 'blur(10px)' },
}

function SlideShell({
  backgroundUrl,
  children,
}: {
  backgroundUrl?: string
  children: React.ReactNode
}) {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {backgroundUrl ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundUrl})` }}
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/55" />
        </>
      ) : null}
      <div className="pointer-events-none absolute right-4 top-4 z-40 md:right-6 md:top-6">
        <img
          src="/img/logo.png"
          alt="Carmen González"
          className="logo-mark"
          draggable={false}
        />
      </div>
      <div className="relative h-full w-full">{children}</div>
    </div>
  )
}

function TitleBlock({
  kicker,
  title,
  subtitle,
  align = 'left',
}: {
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}) {
  const a = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col gap-3 ${a}`}>
      {kicker ? (
        <div className="text-xs font-semibold tracking-[0.24em] uppercase text-white/70">
          {kicker}
        </div>
      ) : null}
      <h1 className="text-balance text-4xl md:text-6xl font-semibold leading-[1.03]">
        <span className="gradient-gold">{title}</span>
      </h1>
      {subtitle ? (
        <p className="text-balance text-base md:text-xl text-white/80 max-w-2xl">{subtitle}</p>
      ) : null}
    </div>
  )
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="mt-6 grid gap-3 text-sm md:text-base text-white/82">
      {bullets.map((b) => (
        <li key={b} className="flex gap-3">
          <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-yellow-300/80 shadow-soft" />
          <span className="leading-relaxed">{b}</span>
        </li>
      ))}
    </ul>
  )
}

function Chips({ chips }: { chips: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {chips.map((c) => (
        <span
          key={c}
          className="glass rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold text-white/80"
        >
          {c}
        </span>
      ))}
    </div>
  )
}

export function Slide({ slide }: Props) {
  const bg = slide.layout === 'fullImage' || slide.layout === 'hero' ? slide.image?.url : undefined

  return (
    <SlideShell backgroundUrl={bg}>
      <motion.div
        className="mx-auto flex h-full w-full max-w-6xl items-center px-4 py-10"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <SlideBody slide={slide} />
      </motion.div>
    </SlideShell>
  )
}

function SlideBody({ slide }: { slide: SlideContent }) {
  switch (slide.layout) {
    case 'hero':
      if (slide.id === 'cover') {
        return (
          <div className="w-full">
            <div className="grid gap-6 md:grid-cols-[1.35fr_0.65fr] md:items-end">
              <div className="glass shadow-soft rounded-[28px] p-8 md:p-14">
                {slide.kicker ? (
                  <div className="text-[11px] md:text-xs font-semibold tracking-[0.32em] uppercase text-white/75">
                    {slide.kicker}
                  </div>
                ) : null}

                <h1 className="mt-4 text-balance text-5xl sm:text-6xl md:text-7xl lg:text-[86px] font-extrabold leading-[0.98]">
                  <span className="gradient-gold">{slide.title}</span>
                </h1>

                {slide.subtitle ? (
                  <p className="mt-5 text-balance text-base sm:text-lg md:text-2xl text-white/85 max-w-3xl">
                    {slide.subtitle}
                  </p>
                ) : null}

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="glass rounded-full px-4 py-2 text-xs md:text-sm font-semibold text-white/80">
                    Nivel: Principiante
                  </span>
                  <span className="glass rounded-full px-4 py-2 text-xs md:text-sm font-semibold text-white/80">
                    Tema: Colorimetría capilar
                  </span>
                  <span className="glass rounded-full px-4 py-2 text-xs md:text-sm font-semibold text-white/80">
                    Navega con ← →
                  </span>
                </div>
              </div>

              <div className="glass shadow-soft rounded-[28px] p-6 md:p-8">
                <div className="text-xs font-semibold tracking-[0.24em] uppercase text-white/70">
                  Masterclass
                </div>
                <div className="mt-2 text-lg md:text-2xl font-extrabold text-white/90">
                  “Resultados seguros, sin adivinar”
                </div>
                <div className="mt-3 text-sm md:text-base text-white/70">
                  Aprenderás fundamentos, neutralización y diagnóstico para formular con confianza.
                </div>
              </div>
            </div>
          </div>
        )
      }
      return (
        <div className="w-full">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-12">
            <TitleBlock
              kicker={slide.kicker}
              title={slide.title}
              subtitle={slide.subtitle}
              align="center"
            />
            {slide.price ? (
              <div className="mt-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                <div className="glass rounded-2xl p-5 md:p-6">
                  <div className="flex flex-wrap items-end gap-3">
                    <div className="text-white/65 line-through text-lg md:text-xl font-semibold">
                      ANTES: {slide.price.before}
                    </div>
                    <div className="text-3xl md:text-5xl font-extrabold text-yellow-200">
                      HOY: {slide.price.today}
                    </div>
                  </div>
                  <div className="mt-2 text-sm md:text-base font-semibold text-white/80">
                    {slide.price.urgency}
                  </div>
                </div>
                <a
                  href="https://www.carmengestilista.com/ebook-colorimetria-capilar"
                  target="_blank"
                  rel="noreferrer"
                  className="shadow-soft inline-flex items-center justify-center rounded-2xl bg-yellow-300 px-6 py-5 text-base md:text-lg font-extrabold text-black transition hover:-translate-y-0.5 hover:bg-yellow-200"
                >
                  👉 {slide.price.cta}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      )

    case 'profile':
      return (
        <div className="grid w-full gap-6 overflow-hidden md:grid-cols-[1.1fr_0.9fr] md:items-stretch">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10 min-w-0">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
            {slide.stats ? (
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {slide.stats.map((s) => (
                  <div key={s.label} className="glass rounded-2xl p-4 min-w-0">
                    <div className="text-[clamp(16px,2.1vw,24px)] font-extrabold text-white leading-tight text-balance break-words hyphens-auto max-w-full">
                      {s.value}
                    </div>
                    <div className="mt-2 text-xs md:text-sm text-white/70 leading-snug break-words">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          {slide.image ? (
            <img
              src={slide.image.url}
              alt={slide.image.alt}
              className={[
                'justify-self-center self-center',
                slide.image.url.startsWith('/img/')
                  ? 'img-portrait'
                  : 'h-[62vh] md:h-[70vh] object-cover',
              ].join(' ')}
            />
          ) : null}
        </div>
      )

    case 'welcome':
      return (
        <div className="grid w-full items-center gap-6 md:grid-cols-[1fr_0.9fr]">
          <div>
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
          </div>
          {slide.image ? (
            <img
              src={slide.image.url}
              alt={slide.image.alt}
              className={[
                'justify-self-center self-center',
                slide.image.url.startsWith('/img/')
                  ? 'img-centered'
                  : 'shadow-soft w-full rounded-3xl h-[52vh] object-cover',
              ].join(' ')}
            />
          ) : null}
        </div>
      )

    case 'objective':
      return (
        <div className="w-full">
          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
              <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
              {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
              {slide.note ? <div className="mt-6 text-sm text-white/70">{slide.note}</div> : null}
            </div>
            <div className="grid gap-3">
              <div className="glass shadow-soft rounded-3xl p-6">
                <div className="text-sm font-semibold text-white/70">Tip rápido</div>
                <div className="mt-2 text-base md:text-lg font-semibold text-white/85">
                  Si entiendes la neutralización, ya tienes el 50% del camino.
                </div>
              </div>
              <div className="glass shadow-soft rounded-3xl p-6">
                <div className="text-sm font-semibold text-white/70">Atajo mental</div>
                <div className="mt-2 text-base md:text-lg font-semibold text-white/85">
                  Altura (claro/oscuro) + Fondo (calidez) + Reflejo (matiz) = Resultado.
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'splitLeft':
    case 'splitRight': {
      const imageFirst = slide.layout === 'splitLeft'
      const image = slide.image
      return (
        <div className="grid w-full items-center gap-7 md:grid-cols-2">
          {imageFirst ? (
            <div className="relative">
              {image ? (
                <img
                  src={image.url}
                  alt={image.alt}
                  className="shadow-soft h-[60vh] w-full rounded-3xl object-cover"
                />
              ) : null}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
            </div>
          ) : null}
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.chips ? <Chips chips={slide.chips} /> : null}
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
            {slide.note ? <div className="mt-6 text-sm text-white/70">{slide.note}</div> : null}
          </div>
          {!imageFirst ? (
            <div className="relative">
              {image ? (
                <img
                  src={image.url}
                  alt={image.alt}
                  className="shadow-soft h-[60vh] w-full rounded-3xl object-cover"
                />
              ) : null}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
            </div>
          ) : null}
        </div>
      )
    }

    case 'fullImage':
      return (
        <div className="w-full">
          <div className="glass shadow-soft max-w-4xl rounded-3xl p-7 md:p-12">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
            {slide.note ? <div className="mt-6 text-sm text-white/70">{slide.note}</div> : null}
          </div>
        </div>
      )

    case 'gridCards':
      return (
        <div className="w-full">
          <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
          {slide.chips ? <Chips chips={slide.chips} /> : null}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {(slide.bullets ?? []).map((b) => (
              <div key={b} className="glass shadow-soft rounded-3xl p-6">
                <div className="text-sm font-semibold text-white/70">Clave</div>
                <div className="mt-2 text-base md:text-lg font-semibold text-white/85">{b}</div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'diagram':
      return (
        <div className="grid w-full items-center gap-6 md:grid-cols-[1fr_1fr]">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
          </div>
          <div className="grid gap-4">
            {slide.image ? (
              <img
                src={slide.image.url}
                alt={slide.image.alt}
                className="justify-self-center self-center img-centered"
              />
            ) : null}
            <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
              <div className="text-sm font-semibold tracking-[0.2em] uppercase text-white/70">
                Mezclas rápidas
              </div>
              <div className="mt-6 grid gap-3">
                {[
                  { a: 'Rojo', b: 'Azul', c: 'Violeta' },
                  { a: 'Azul', b: 'Amarillo', c: 'Verde' },
                  { a: 'Amarillo', b: 'Rojo', c: 'Naranja' },
                ].map((r) => (
                  <div key={r.c} className="glass rounded-2xl p-5">
                    <div className="text-white/85 font-semibold">
                      {r.a} <span className="text-white/50">+</span> {r.b}{' '}
                      <span className="text-white/50">=</span>{' '}
                      <span className="text-yellow-200">{r.c}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )

    case 'table':
      return (
        <div className="w-full">
          <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
          {slide.image ? (
            <img
              src={slide.image.url}
              alt={slide.image.alt}
              className="mt-7 justify-self-center self-center img-centered"
            />
          ) : null}
          <div className="mt-8 overflow-hidden rounded-3xl glass shadow-soft">
            <div className="grid grid-cols-[120px_160px_1fr] gap-0 border-b border-white/10 px-5 py-4 text-xs font-semibold tracking-[0.22em] uppercase text-white/70">
              <div>Nivel</div>
              <div>Fondo</div>
              <div>Qué significa</div>
            </div>
            <div className="divide-y divide-white/10">
              {(slide.table11 ?? []).map((row) => (
                <div
                  key={row.level}
                  className="grid grid-cols-[120px_160px_1fr] gap-0 px-5 py-4"
                >
                  <div className="font-extrabold text-white/90">{row.level}</div>
                  <div className="font-semibold text-yellow-200">{row.reflection}</div>
                  <div className="text-white/75">{row.description}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 text-sm text-white/70">
            Recuerda: el fondo cálido siempre aparece; tu trabajo es equilibrarlo con el reflejo.
          </div>
        </div>
      )

    case 'checklist':
      return (
        <div className="grid w-full items-start gap-6 md:grid-cols-[1fr_0.9fr]">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            <div className="mt-7 grid gap-3">
              {(slide.bullets ?? []).map((b) => (
                <div key={b} className="glass rounded-2xl p-5">
                  <div className="flex gap-3">
                    <div className="mt-0.5 h-6 w-6 rounded-full bg-purple-400/20 ring-1 ring-purple-300/30 flex items-center justify-center">
                      <span className="text-purple-200 font-extrabold">✓</span>
                    </div>
                    <div className="text-white/82 font-semibold leading-relaxed">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <div className="text-sm font-semibold tracking-[0.22em] uppercase text-white/70">
              Regla práctica
            </div>
            <div className="mt-3 text-lg md:text-2xl font-extrabold text-white/90 text-balance">
              “Si no lo puedes explicar, no lo formules.”
            </div>
            <div className="mt-4 text-white/70">
              Primero entiende base + fondo + porosidad, y luego decides reflejo y oxidante.
            </div>
          </div>
        </div>
      )

    case 'process':
      return (
        <div className="grid w-full items-start gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {(slide.steps ?? []).map((s) => (
                <div key={s.title} className="glass shadow-soft rounded-3xl p-6">
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-white/70">
                    {s.title}
                  </div>
                  <div className="mt-2 text-base md:text-lg font-semibold text-white/85">
                    {s.text}
                  </div>
                </div>
              ))}
              {(slide.bullets ?? []).map((b) => (
                <div key={b} className="glass shadow-soft rounded-3xl p-6">
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-white/70">
                    Idea clave
                  </div>
                  <div className="mt-2 text-base md:text-lg font-semibold text-white/85">{b}</div>
                </div>
              ))}
            </div>
          </div>
          {slide.image ? (
            <img
              src={slide.image.url}
              alt={slide.image.alt}
              className="justify-self-center self-center img-centered"
            />
          ) : null}
        </div>
      )

    case 'mistakes':
      return (
        <div className="grid w-full items-start gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            <div className="mt-7 grid gap-3">
              {(slide.bullets ?? []).map((b) => (
                <div key={b} className="glass rounded-2xl p-5">
                  <div className="flex gap-3">
                    <div className="mt-0.5 h-6 w-6 rounded-full bg-yellow-300/15 ring-1 ring-yellow-300/30 flex items-center justify-center">
                      <span className="text-yellow-200 font-extrabold">!</span>
                    </div>
                    <div className="text-white/82 font-semibold leading-relaxed">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <div className="text-sm font-semibold tracking-[0.22em] uppercase text-white/70">
              Antídoto
            </div>
            <div className="mt-3 text-lg md:text-2xl font-extrabold text-white/90 text-balance">
              Diagnóstico + control del fondo + dosis mínima de corrector.
            </div>
            <div className="mt-4 text-white/70">
              Si dudas, baja el oxidante y prioriza salud capilar.
            </div>
          </div>
        </div>
      )

    case 'offer':
      return (
        <div className="grid w-full items-center gap-6 md:grid-cols-2">
          <div className="glass shadow-soft rounded-3xl p-7 md:p-10">
            <TitleBlock title={slide.title} subtitle={slide.subtitle} kicker={slide.kicker} />
            {slide.bullets ? <Bullets bullets={slide.bullets} /> : null}
            <div className="mt-8 glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-white/70">Bonus</div>
              <div className="mt-1 text-base md:text-lg font-semibold text-white/85">
                Incluye una mini-guía de neutralización para “salvar” rubios.
              </div>
            </div>
          </div>
          {slide.image ? (
            <img
              src={slide.image.url}
              alt={slide.image.alt}
              className={[
                'shadow-soft w-full rounded-3xl',
                slide.image.url.startsWith('/img/') ? 'img-local' : 'h-[56vh] object-cover',
              ].join(' ')}
            />
          ) : null}
        </div>
      )
  }
}

