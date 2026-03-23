import { useRef, useState, useEffect } from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TeasersSlice from './components/TeasersSlice';
import CtaSlice from './components/CtaSlice';
import GlobalPartners from './components/GlobalPartners';
import StatsSlice from './components/StatsSlice';
import NewsFeedSlice from './components/NewsFeedSlice';
import EventsSlice from './components/EventsSlice';
import Footer from './components/Footer';

export default function App() {
  const footerRef = useRef(null)
  const [spacerH, setSpacerH] = useState(0)

  useEffect(() => {
    if (!footerRef.current) return
    const ro = new ResizeObserver(([e]) => setSpacerH(e.contentRect.height))
    ro.observe(footerRef.current)
    return () => ro.disconnect()
  }, [])

  return (
    <>
      {/* Content sits above the fixed footer */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar />
        <Hero />
        <TeasersSlice />
        <CtaSlice />
        <GlobalPartners />
        <StatsSlice />
        <NewsFeedSlice />
        <EventsSlice />
      </div>

      {/* Spacer matches footer height so page scrolls far enough to reveal it */}
      <div aria-hidden="true" style={{ height: spacerH }} />

      <Footer ref={footerRef} />
    </>
  );
}
