import { useParams, Link, useNavigate } from 'react-router-dom';
import projects from '../data/projects.js';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';

function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 py-16">
        <p className="text-muted mb-4">Projeto não encontrado.</p>
        <Link to="/" className="text-gold font-semibold">← Voltar</Link>
      </div>
    );
  }

  // Navegação circular: -1 vira o último projeto, length vira o primeiro —
  // evita checar limites manualmente em cada direção.
  function goToOffset(offset) {
    const nextIndex = (index + offset + projects.length) % projects.length;
    navigate(`/projeto/${projects[nextIndex].slug}`);
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-16 py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gold mb-5 no-underline">
        ← Voltar
      </Link>

      <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
        <h1 className="font-heading font-bold text-3xl">{project.name}</h1>
        <div className="text-sm text-muted">
          <Link to="/" className="text-muted no-underline">Início</Link> /{' '}
          <span className="text-ink">{project.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-8 mb-12">
        {project.images.length > 0 ? (
          <img
            src={project.images[0]}
            alt={project.name}
            className="w-full min-h-[380px] object-cover rounded-2xl"
          />
        ) : (
          <ImagePlaceholder label="screenshot principal do projeto" className="w-full min-h-[380px]" />
        )}
        <div className="bg-surface-alt border border-white/10 rounded-2xl p-8">
          <h2 className="font-heading font-bold text-xl mb-5">Informações do Projeto</h2>
          <div className="flex flex-col gap-3.5 text-sm">
            <div className="border-b border-white/10 pb-3">
              <span className="text-muted/70">Categoria: </span>
              {project.category}
            </div>
            <div className="border-b border-white/10 pb-3">
              <span className="text-muted/70">Dataset: </span>
              {project.dataset}
            </div>
            <div className="border-b border-white/10 pb-3">
              <span className="text-muted/70">Publicado em: </span>
              {project.date}
            </div>
          </div>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 mt-6 px-5 py-3 bg-card rounded-lg font-semibold text-sm no-underline text-ink min-h-[44px]"
          >
            Ver no GitHub
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 mt-3 px-5 py-3 border border-white/15 rounded-lg font-semibold text-sm no-underline text-ink min-h-[44px]"
            >
              Ver Demo
            </a>
          )}
        </div>
      </div>

      <h2 className="font-heading font-bold text-2xl mb-4.5">Visão Geral</h2>
      {project.overview.map((paragraph) => (
        <p key={paragraph} className="text-[15px] leading-relaxed text-muted max-w-[900px] mb-4">
          {paragraph}
        </p>
      ))}

      <h2 className="font-heading font-bold text-2xl mt-12 mb-6">Principais Pontos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.features.map((f) => (
          <div key={f.title} className="bg-surface-alt border border-white/10 rounded-xl p-7">
            <div className="w-9 h-9 rounded-full border-2 border-gold mb-5" />
            <div className="font-semibold text-[17px] mb-2.5">{f.title}</div>
            <p className="text-sm text-muted leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-12 pt-8 border-t border-white/10">
        <button
          type="button"
          onClick={() => goToOffset(-1)}
          className="text-sm font-semibold text-muted min-h-[44px]"
        >
          ← Projeto anterior
        </button>
        <button
          type="button"
          onClick={() => goToOffset(1)}
          className="text-sm font-semibold text-muted min-h-[44px]"
        >
          Próximo projeto →
        </button>
      </div>
    </div>
  );
}

export default ProjectDetailPage;
