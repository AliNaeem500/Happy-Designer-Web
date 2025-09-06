import Navbar from './componets/Navbar';
import BackgroundVideoSection from './componets/BackgroundVideoSection';
import Hero from './componets/Hero';
import Projects from './componets/Projects';
import About from './componets/About';
import Contact from './componets/Contact';
import Footer from './componets/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <BackgroundVideoSection />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
