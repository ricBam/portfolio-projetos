import { Link } from 'react-router-dom';
import projects from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ImagePlaceholder from './ImagePlaceholder.jsx';

function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="bg-surface-alt py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16">
        <div className="text-center mb-14">
          <p className="text-sm tracking-widest uppercase text-gold mb-3">Portfólio</p>
          <h2 className="font-heading font-semibold text-3xl">Projetos em destaque</h2>
        </div>

        {featured && (
          <div className="bg-card border border-white/5 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] mb-8">
            {featured.images.length > 0 ? (
              <img
                src={featured.images[0]}
                alt={featured.name}
                className="w-full h-full min-h-[320px] object-cover"
              />
            ) : (
              <ImagePlaceholder label="screenshot do projeto em destaque" className="w-full min-h-[320px]" />
            )}
            <div className="p-10 flex flex-col justify-center">
              <p className="text-[13px] text-gold mb-2">PROJETO EM DESTAQUE</p>
              <div className="font-bold text-2xl mb-3">{featured.name}</div>
              <p className="text-[15px] text-muted leading-relaxed mb-5">{featured.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {featured.tags.map((tag) => (
                  <span key={tag} className="px-3.5 py-1.5 bg-white/5 rounded-full text-[13px]">
                    {tag}
                  </span>
                ))}
              </div>
              <Link to={`/projeto/${featured.slug}`} className="font-semibold text-[15px]">
                Ver projeto →
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
