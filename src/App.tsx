import { ReactLenis, useLenis } from 'lenis/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { StatBand } from './components/StatBand'
import { HowItWorks } from './components/HowItWorks'
import { Moat } from './components/Moat'
import { Features } from './components/Features'
import { ProductShots } from './components/ProductShots'
import { Deliverability } from './components/Deliverability'
import { Comparison } from './components/Comparison'
import { WhoFor } from './components/WhoFor'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { scroll } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const SkyCanvas = lazy(() => import('./three/SkyCanvas'))

function Content() {
  // Keep ScrollTrigger in sync with Lenis, and feed the shared scroll state that
  // drives the 3D parallax (no React re-render per scroll frame).
  useLenis((lenis: any) => {
    ScrollTrigger.update()
    scroll.y = lenis?.scroll ?? window.scrollY
    scroll.progress = lenis?.progress ?? 0
  })
  return (
    <>
      <Header />
      <main className="relative z-10">
        <Hero />
        <StatBand />
        <HowItWorks />
        <Moat />
        <Features />
        <ProductShots />
        <Deliverability />
        <Comparison />
        <WhoFor />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  const lenisRef = useRef<any>(null)

  // Decorative scene: mount after first paint so it never blocks LCP.
  const [showSky, setShowSky] = useState(false)
  useEffect(() => {
    const ric = (window as any).requestIdleCallback
    if (ric) {
      const h = ric(() => setShowSky(true), { timeout: 1500 })
      return () => (window as any).cancelIdleCallback?.(h)
    }
    const h = setTimeout(() => setShowSky(true), 400)
    return () => clearTimeout(h)
  }, [])

  useEffect(() => {
    // Drive Lenis from GSAP's ticker (single rAF) — Lenis + GSAP docs pattern.
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1 }} ref={lenisRef}>
      {/* Page base: dark at the very top (hero) easing to white, so the flight
          sky reads vivid behind the hero and ghosts behind the light body. */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-white" />
      <div className="grid-paper pointer-events-none fixed inset-0 -z-20 opacity-70" />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 -z-20 h-[100vh]"
        style={{ background: 'linear-gradient(180deg,#0a1430 0%,#0c1838 55%,rgba(247,249,252,0) 100%)' }}
      />
      {/* Fixed flight-sky canvas behind everything. */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        {showSky && (
          <Suspense fallback={null}>
            <SkyCanvas />
          </Suspense>
        )}
      </div>
      <Content />
    </ReactLenis>
  )
}
