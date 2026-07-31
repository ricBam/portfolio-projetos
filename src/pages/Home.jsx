import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Stats from '../components/Stats.jsx';
import About from '../components/About.jsx';
import WhyData from '../components/WhyData.jsx';
import Experience from '../components/Experience.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';

function Home() {
  const location = useLocation();

  // Quando a Sidebar navega de volta pra Home a partir da página de
  // detalhe de projeto (ver Sidebar.jsx), ela passa o id da seção via
  // location.state — aqui a gente rola até lá assim que a Home monta.
  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.state]);

  return (
    <div>
      <Hero />
      <Stats />
      <About />
      <WhyData />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <div className="py-8 text-center text-[13px] text-muted/60 border-t border-white/5">
        © 2026 Ricardo Borges. Portfólio pessoal.
      </div>
    </div>
  );
}

export default Home;
