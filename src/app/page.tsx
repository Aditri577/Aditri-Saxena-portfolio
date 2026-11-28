import Navbar from '@/components/layout/Navbar';
import Loader from '@/components/ui/Loader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Achievements from '@/components/sections/Achievements';
import Aspirations from '@/components/sections/Aspirations';
import Contact from '@/components/sections/Contact';
import JoeChatbot from '@/components/ui/JoeChatbot';

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Aspirations />
        <Contact />
      </main>
      <JoeChatbot />
    </>
  );
}
