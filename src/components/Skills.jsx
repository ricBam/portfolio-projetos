import skills from '../data/skills.js';

function Skills() {
  return (
    <section id="skills" className="bg-surface-alt py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16">
        <div className="mb-12">
          <h2 className="font-heading font-bold text-3xl mb-4">Skills</h2>
          <div className="w-14 h-[3px] bg-gold mb-5" />
          <p className="text-base text-muted">Principais ferramentas e linguagens que uso no dia a dia.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-7">
          {skills.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between text-[13px] tracking-wide uppercase text-muted mb-2">
                <span>{s.name}</span>
                <span>{s.level}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gold rounded-full" style={{ width: `${s.barWidth}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
