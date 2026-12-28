import { useEffect, useRef, useState } from 'react'

const EFFECT_LOADERS = {
  fog: () => import('vanta/dist/vanta.fog.min'),
  waves: () => import('vanta/dist/vanta.waves.min'),
  net: () => import('vanta/dist/vanta.net.min'),
  birds: () => import('vanta/dist/vanta.birds.min'),
}

function getEffectConfig(effectId, el, THREE) {
  const base = {
    el,
    THREE,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200,
    minWidth: 200,
    scale: 1,
    scaleMobile: 1,
  }

  if (effectId === 'fog') {
    return {
      ...base,
      highlightColor: 0xfbf6e4,
      midtoneColor: 0xc2e4f4,
      lowlightColor: 0xb7e4d3,
      baseColor: 0xdfeff6,
      blurFactor: 0.62,
      speed: 0.7,
      zoom: 0.85,
    }
  }

  if (effectId === 'waves') {
    return {
      ...base,
      color: 0xa9d2e4,
      shininess: 18,
      waveHeight: 11,
      waveSpeed: 0.45,
      zoom: 0.85,
    }
  }

  if (effectId === 'net') {
    return {
      ...base,
      color: 0x4c87a1,
      backgroundColor: 0xd9edf4,
      points: 9,
      maxDistance: 21,
      spacing: 19,
      showDots: true,
    }
  }

  return {
    ...base,
    backgroundColor: 0xd9edf4,
    backgroundAlpha: 1,
    color1: 0x1a5670,
    color2: 0x5ca6a2,
    colorMode: 'lerpGradient',
    birdSize: 0.95,
    wingSpan: 22,
    speedLimit: 3,
    separation: 48,
    alignment: 42,
    cohesion: 36,
    quantity: 3,
  }
}

export default function VantaBackground({ effect, paused, onStatusChange }) {
  const containerRef = useRef(null)
  const instanceRef = useRef(null)
  const [webglError, setWebglError] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || effect === 'off') {
      instanceRef.current?.destroy()
      instanceRef.current = null
      onStatusChange?.('static')
      return undefined
    }

    const loader = EFFECT_LOADERS[effect]
    if (!loader) return undefined

    let cancelled = false

    Promise.all([import('three'), loader()])
      .then(([THREE, mod]) => {
        if (cancelled || !containerRef.current) return
        const createEffect =
          typeof mod === 'function'
            ? mod
            : typeof mod?.default === 'function'
              ? mod.default
              : mod?.default?.default
        if (typeof createEffect !== 'function') {
          throw new Error(`Vanta effect "${effect}" did not export a factory function.`)
        }

        instanceRef.current?.destroy()
        const next = createEffect(getEffectConfig(effect, containerRef.current, THREE))
        instanceRef.current = next
        setWebglError(false)
        onStatusChange?.('ready')

        if (paused && next?.req) {
          cancelAnimationFrame(next.req)
          next.req = null
          next.prevNow = null
        }
      })
      .catch(() => {
        if (cancelled) return
        setWebglError(true)
        onStatusChange?.('fallback')
      })

    return () => {
      cancelled = true
      if (instanceRef.current) {
        instanceRef.current.destroy()
        instanceRef.current = null
      }
    }
    // Pause toggles freeze/resume the existing instance in the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effect])

  useEffect(() => {
    const instance = instanceRef.current
    if (!instance) return

    if (paused) {
      if (instance.req) {
        cancelAnimationFrame(instance.req)
        instance.req = null
      }
      instance.prevNow = null
    } else if (!instance.req && typeof instance.animationLoop === 'function') {
      instance.animationLoop()
    }
  }, [paused])

  const veilClass =
    effect === 'off' || webglError
      ? 'vanta-veil vanta-veil--off'
      : effect === 'fog'
        ? 'vanta-veil vanta-veil--fog'
        : 'vanta-veil vanta-veil--strong'

  return (
    <>
      <div
        ref={containerRef}
        className="vanta-layer"
        aria-hidden="true"
        data-effect={webglError ? 'off' : effect}
      />
      <div className={veilClass} aria-hidden="true" />
    </>
  )
}
