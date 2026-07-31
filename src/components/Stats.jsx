import stats from '../data/stats.js';

function Stats() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-16 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((s) => (
        <div key={s.label} className="bg-card border border-white/5 rounded-xl p-7 text-center">
          <div className="font-heading text-3xl font-bold text-gold">{s.value}</div>
          <div className="text-sm text-muted mt-1.5">{s.label}</div>
        </div>
      ))}
    </section>
  );
}

export default Stats;
