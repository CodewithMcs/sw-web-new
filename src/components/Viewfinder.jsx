import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const pad = (n) => String(n).padStart(2, '0')

/** Camera viewfinder overlay: REC light, running timecode, frame guides. */
export default function Viewfinder({ minimal = false }) {
  const tc = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return undefined
    let raf
    const start = performance.now() - 84_000 // start at 00:01:24
    const tick = (now) => {
      const t = (now - start) / 1000
      const f = Math.floor((t % 1) * 24)
      const s = Math.floor(t)
      if (tc.current) {
        tc.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const corner = 'absolute size-7 border-white/90'

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 font-mono text-[0.62rem] tracking-[0.12em] text-white sm:text-[0.68rem]">
      {/* cinematic grade: warm vignette */}
      {!minimal && (
        <>
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgb(23_14_40/0.45))]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#ffb36b]/10 via-transparent to-[#C77700]/15 mix-blend-soft-light" />

      {/* 2.39:1 frame guides */}
      <div className="absolute inset-x-0 top-[12%] h-px bg-white/30" />
      <div className="absolute inset-x-0 bottom-[22%] h-px bg-white/30" />
        </>
      )}

      {/* corner brackets */}
      <span className={`${corner} top-4 left-4 border-t-2 border-l-2`} />
      <span className={`${corner} top-4 right-4 border-t-2 border-r-2`} />
      <span className={`${corner} right-4 bottom-4 border-r-2 border-b-2`} />
      <span className={`${corner} bottom-4 left-4 border-b-2 border-l-2`} />

      {/* centre focus mark */}
      <span className="absolute top-[42%] left-1/2 size-6 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute top-1/2 left-0 h-px w-full bg-surface/70" />
        <span className="absolute top-0 left-1/2 h-full w-px bg-surface/70" />
      </span>

      {/* HUD */}
      <div className="absolute top-6 left-7 flex items-center gap-1.5 font-semibold">
        <span className="size-2 animate-pulse rounded-full bg-[#ff3b5c] shadow-[0_0_8px_#ff3b5c]" />
        REC
      </div>
      <div className="absolute top-6 right-7 font-semibold opacity-90">4K · 24FPS</div>
      <div className="absolute right-7 bottom-[1.6rem] hidden flex-col items-end gap-0.5 sm:flex">
        <span className="opacity-70">2.39 : 1</span>
        <span ref={tc} className="font-semibold tabular-nums">
          00:01:24:00
        </span>
      </div>
    </div>
  )
}
