import { useState } from 'react';

export function FormularioTarefa({ onAdicionarTarefa }) {
  const [texto, setTexto] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (texto.trim() === '') return;
    onAdicionarTarefa(texto);
    setTexto('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Nova tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg cursor-pointer"
      >
        Adicionar
      </button>
    </form>
  );
}
