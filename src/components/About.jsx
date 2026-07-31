import profile from '../data/profile.js';

function About() {
  return (
    <section id="about" className="max-w-[900px] mx-auto px-6 md:px-16 py-16">
      <p className="text-sm tracking-widest uppercase text-gold mb-3">Sobre</p>
      <h2 className="font-heading font-semibold text-3xl mb-5">
        Da engenharia eletrônica à análise de dados
      </h2>
      <p className="text-base leading-relaxed text-muted mb-6">{profile.bio}</p>
      <div className="text-[15px]">
        <span className="text-muted/70 block">Localização</span>
        {profile.location}
      </div>
    </section>
  );
}

export default About;
