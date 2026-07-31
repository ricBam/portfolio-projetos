import profile from '../data/profile.js';
import education from '../data/education.js';
import experience from '../data/experience.js';
import certifications from '../data/certifications.js';

function TimelineDot({ last = false }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-3 h-3 rounded-full border-2 border-gold mt-1" />
      {!last && <div className="w-px flex-1 bg-white/10 mt-1" />}
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="max-w-[1200px] mx-auto px-6 md:px-16 py-16">
      <div className="text-center mb-14">
        <p className="text-sm tracking-widest uppercase text-gold mb-3">Trajetória</p>
        <h2 className="font-heading font-semibold text-3xl">Experiência profissional</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Coluna esquerda: Resumo + Formação */}
        <div>
          <h3 className="font-heading font-bold text-2xl mb-6">Resumo</h3>
          <div className="grid grid-cols-[20px_1fr] gap-4 mb-11">
            <TimelineDot />
            <div>
              <div className="font-semibold text-[15px] uppercase tracking-wide mb-2.5">{profile.name}</div>
              <p className="text-[15px] italic text-muted leading-relaxed mb-4">
                Profissional em transição de engenharia eletrônica para dados, combinando pensamento
                de sistemas com análise orientada a dados.
              </p>
              <div className="flex flex-col gap-2 text-sm text-muted">
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <h3 className="font-heading font-bold text-2xl mb-6">Formação</h3>
          {education.map((e, i) => (
            <div key={e.degree} className="grid grid-cols-[20px_1fr] gap-4 pb-8">
              <TimelineDot last={i === education.length - 1} />
              <div>
                <div className="font-semibold text-[15px] uppercase tracking-wide mb-2">{e.degree}</div>
                <div className="text-[13px] text-muted/70 mb-1.5">{e.period}</div>
                <div className="text-sm italic text-muted mb-2">{e.school}</div>
                <p className="text-sm text-muted leading-relaxed">{e.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Coluna direita: Experiência Profissional */}
        <div>
          <h3 className="font-heading font-bold text-2xl mb-6">Experiência Profissional</h3>
          {experience.map((exp, i) => (
            <div key={exp.role + exp.period} className="grid grid-cols-[20px_1fr] gap-4 pb-8">
              <TimelineDot last={i === experience.length - 1} />
              <div>
                <div className="font-semibold text-[15px] uppercase tracking-wide mb-2">{exp.role}</div>
                <div className="text-[13px] text-muted/70 mb-1.5">{exp.period}</div>
                <div className="text-sm italic text-muted mb-3">{exp.company}</div>
                <ul className="flex flex-col gap-2">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-muted leading-relaxed">
                      <span>•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificações — linha corrida, full-width */}
      <div className="flex items-center gap-2.5 font-heading font-bold text-2xl mt-14 mb-6">
        <span className="w-3.5 h-3.5 border-2 border-gold rounded-full flex-shrink-0" />
        Certificações
      </div>
      <div className="flex flex-wrap gap-10">
        {certifications.map((c) => (
          <div key={c.name} className="flex items-center gap-3.5">
            <span className="w-2.5 h-2.5 rounded-full bg-muted flex-shrink-0" />
            <div>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noreferrer" className="font-semibold text-[15px] block">
                  {c.name}
                </a>
              ) : (
                <div className="font-semibold text-[15px] text-ink">{c.name}</div>
              )}
              <div className="text-[13px] text-muted/70">{c.year}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
