// Placeholder visível e estilizado — nunca um <img> quebrado. Usado sempre
// que uma foto/imagem real ainda não existe (fotos de perfil, projetos
// sem screenshot). Trocar por <img> real é o único passo necessário
// depois que o usuário fornecer o arquivo.
function ImagePlaceholder({ label = 'imagem', className = '' }) {
  return (
    <div
      className={`bg-card border border-dashed border-white/15 rounded-2xl flex items-center justify-center text-center p-6 ${className}`}
    >
      <span className="text-muted text-sm">{label}</span>
    </div>
  );
}

export default ImagePlaceholder;
