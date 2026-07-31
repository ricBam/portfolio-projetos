import { useNavigate, useLocation } from 'react-router-dom';
import profile from '../data/profile.js';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', shape: 'square' },
  { id: 'about', label: 'Sobre', shape: 'circle' },
  { id: 'why-data', label: 'Por que Dados', shape: 'diamond' },
  { id: 'experience', label: 'Experiência', shape: 'ring' },
  { id: 'skills', label: 'Skills', shape: 'diamond' },
  { id: 'projects', label: 'Projetos', shape: 'square' },
  { id: 'contact', label: 'Contato', shape: 'circle' },
];

function NavIcon({ shape }) {
  const base = 'w-2.5 h-2.5 flex-shrink-0 bg-current';
  if (shape === 'circle') return <span className={`${base} rounded-full`} />;
  if (shape === 'diamond') return <span className={`${base} rotate-45`} />;
  if (shape === 'ring') return <span className={`${base} rounded-full bg-transparent border-2 border-current w-3 h-3`} />;
  return <span className={`${base} rounded-sm`} />; // square
}

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  // HashRouter usa "#/rota" para navegação — um <a href="#hero"> tentaria
  // navegar para a rota "/hero" em vez de rolar até a seção. Por isso o
  // scroll é feito via onClick + scrollIntoView, nunca via href="#id".
  function goToSection(id) {
    onClose?.();
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-6 left-6 w-[220px] bg-surface-alt border border-white/10 rounded-3xl p-8 flex flex-col gap-7 z-40
          transition-transform duration-200
          ${isOpen ? 'translate-x-0' : '-translate-x-[120%]'} lg:translate-x-0`}
      >
        <div className="font-heading font-bold text-lg pl-2">Ricardo Borges</div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToSection(item.id)}
              className="flex items-center gap-3 px-2.5 py-3 rounded-lg text-[15px] text-muted hover:text-ink hover:bg-white/5 text-left min-h-[44px]"
            >
              <NavIcon shape={item.shape} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex gap-2 pl-2">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-full bg-card flex items-center justify-center text-xs text-ink no-underline"
          >
            in
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-full bg-card flex items-center justify-center text-xs text-ink no-underline"
          >
            gh
          </a>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
