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
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <TeasersSlice />
      <CtaSlice />
      <GlobalPartners />
      <StatsSlice />
      <NewsFeedSlice />
      <EventsSlice />
      <Footer />
    </div>
  );
}
