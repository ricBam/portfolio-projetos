import profile from '../data/profile.js';

function WhyData() {
  return (
    <section id="why-data" className="bg-surface-alt py-20">
      <div className="max-w-[820px] mx-auto px-6 md:px-16 text-center">
        <p className="text-sm tracking-widest uppercase text-gold mb-3">Motivação</p>
        <h2 className="font-heading font-semibold text-3xl mb-8">
          Por que eu escolhi a área de dados?
        </h2>
        <div className="bg-card rounded-2xl p-8 md:p-10 text-left relative">
          <span
            className="absolute -top-3 left-7 text-6xl text-gold/30 font-heading leading-none select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="text-lg md:text-xl leading-relaxed text-ink italic relative">{profile.whyData}</p>
        </div>
      </div>
    </section>
  );
}

export default WhyData;
