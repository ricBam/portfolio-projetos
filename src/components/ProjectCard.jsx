import { Link } from 'react-router-dom';
import ImagePlaceholder from './ImagePlaceholder.jsx';

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projeto/${project.slug}`}
      className="block bg-card border border-white/5 rounded-xl overflow-hidden no-underline text-ink"
    >
      {project.images.length > 0 ? (
        <img src={project.images[0]} alt={project.name} className="w-full aspect-video object-cover" />
      ) : (
        <ImagePlaceholder label="screenshot do projeto" className="w-full aspect-video" />
      )}
      <div className="p-5">
        <div className="font-semibold text-[17px] mb-2">{project.name}</div>
        <p className="text-sm text-muted leading-relaxed mb-3.5">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-white/5 rounded-full text-xs">
              {tag}
            </span>
          ))}
        </div>
        <span className="font-semibold text-sm text-gold">Ver projeto →</span>
      </div>
    </Link>
  );
}

export default ProjectCard;
