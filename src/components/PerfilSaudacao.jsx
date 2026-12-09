export function PerfilSaudacao({ nomeUsuario }) {
  return (
    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
      <p className="text-xs text-blue-600 font-semibold uppercase">Filho B (Recebe via props do Pai):</p>
      <p className="text-gray-800 font-medium mt-1">
        Olá, <span className="font-bold text-blue-700">{nomeUsuario || 'Visitante'}</span>! Estado sincronizado.
      </p>
    </div>
  );
}
