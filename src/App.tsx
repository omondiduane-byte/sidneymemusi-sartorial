import { useCallback, useState } from 'react'
import type { Piece } from './data'
import { scrollToId } from './hooks'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Atelier from './components/Atelier'
import Collection from './components/Collection'
import Craft from './components/Craft'
import Lookbook from './components/Lookbook'
import Testimonials from './components/Testimonials'
import Bespoke from './components/Bespoke'
import Footer from './components/Footer'
import Lightbox from './components/Lightbox'

export default function App() {
  const [activePiece, setActivePiece] = useState<Piece | null>(null)
  const [reserveId, setReserveId] = useState<string | null>(null)

  const reserve = useCallback((id: string) => {
    setActivePiece(null)
    setReserveId(id)
    requestAnimationFrame(() => scrollToId('bespoke'))
  }, [])

  const consumeReserve = useCallback(() => setReserveId(null), [])

  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Atelier />
        <Collection onOpen={setActivePiece} />
        <Craft />
        <Lookbook />
        <Testimonials />
        <Bespoke reserveId={reserveId} onConsumed={consumeReserve} />
      </main>
      <Footer />
      {activePiece && (
        <Lightbox
          piece={activePiece}
          onClose={() => setActivePiece(null)}
          onNavigate={setActivePiece}
          onReserve={reserve}
        />
      )}
    </>
  )
}