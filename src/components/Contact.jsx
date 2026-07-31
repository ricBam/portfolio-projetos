import profile from '../data/profile.js';

function Contact() {
  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-6 md:px-16 py-16 text-center">
      <p className="text-sm tracking-widest uppercase text-gold mb-3">Contato</p>
      <h2 className="font-heading font-semibold text-3xl mb-4">Vamos conversar?</h2>
      <p className="text-base text-muted max-w-[520px] mx-auto mb-8">
        Aberto a oportunidades em dados. Entre em contato por e-mail ou pelas redes abaixo.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href={`mailto:${profile.email}`}
          className="min-h-[44px] inline-flex items-center px-8 py-3.5 bg-gold text-gold-ink rounded-md font-semibold no-underline"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="min-h-[44px] inline-flex items-center px-8 py-3.5 border border-white/15 rounded-md font-semibold no-underline text-ink"
        >
          LinkedIn
        </a>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="min-h-[44px] inline-flex items-center px-8 py-3.5 border border-white/15 rounded-md font-semibold no-underline text-ink"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;
