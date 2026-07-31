import profile from '../data/profile.js';

function Hero() {
  return (
    <section id="hero" className="max-w-[1200px] mx-auto px-6 md:px-16 pt-16 pb-14 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
      <div>
        <p className="text-sm tracking-widest uppercase text-gold mb-4">{profile.role}</p>
        <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-4">
          {profile.headline}
        </h1>
        <p className="text-lg text-muted leading-relaxed mb-7 max-w-[520px]">{profile.subheadline}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="min-h-[44px] inline-flex items-center px-7 py-3.5 bg-gold text-gold-ink rounded-md font-semibold no-underline"
          >
            Ver Projetos
          </a>
          <a
            href={profile.cvPtUrl}
            download
            className="min-h-[44px] inline-flex items-center px-7 py-3.5 border border-white/15 rounded-md font-semibold no-underline text-ink"
          >
            Baixar CV
          </a>
          <a
            href={profile.cvEnUrl}
            download
            className="min-h-[44px] inline-flex items-center px-7 py-3.5 border border-white/15 rounded-md font-semibold no-underline text-ink"
          >
            Resume (English PDF)
          </a>
        </div>
      </div>
      <img
        src={profile.photoUrl}
        alt={profile.name}
        className="w-full aspect-[4/5] object-cover rounded-2xl"
      />
    </section>
  );
}

export default Hero;
