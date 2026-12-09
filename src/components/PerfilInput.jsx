export function PerfilInput({ nomeUsuario, onAlterarNome }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">Filho A (Altera o estado no Pai):</label>
      <input
        type="text"
        placeholder="Digite um nome para compartilhar..."
        value={nomeUsuario}
        onChange={(e) => onAlterarNome(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
