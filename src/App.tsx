import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Portfolio } from '@/components/sections/Portfolio';
import { Testimonials } from '@/components/sections/Testimonials';
import { Services } from '@/components/sections/Services';
import { About } from '@/components/sections/About';
import { Process } from '@/components/sections/Process';
import { Contacts } from '@/components/sections/Contacts';
import { MarqueeStrip } from '@/components/sections/MarqueeStrip';

const MARQUEE_ITEMS = [
  'YouTube',
  'Reels',
  'Shorts',
  'Коммерческий монтаж',
  'Звуковой дизайн',
  'Цветокоррекция',
];

export default function App() {
  return (
    <div className="min-h-screen bg-ink-900 text-white">
      <Header />
      <main>
        <Hero />
        <MarqueeStrip items={MARQUEE_ITEMS} />
        <Portfolio />
        <Testimonials />
        <Services />
        <About />
        <Process />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
