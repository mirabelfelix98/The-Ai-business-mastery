import { Navbar } from './components/Navbar';
import { StickyTimer } from './components/StickyTimer';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Trust } from './components/Trust';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Statement } from './components/Statement';
import { Proof } from './components/Proof';
import { Offer } from './components/Offer';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <StickyTimer />
      <Hero />
      <Ticker />
      <Trust />
      <Services />
      <Process />
      <Statement />
      <Proof />
      <Offer />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
