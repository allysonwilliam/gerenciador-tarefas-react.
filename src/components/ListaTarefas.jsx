export function ListaTarefas({ tarefas, onAlternarConcluida, onRemoverTarefa }) {
  if (tarefas.length === 0) {
    return <p className="text-gray-500 text-sm text-center py-6">Nenhuma tarefa cadastrada.</p>;
  }

  return (
    <ul className="space-y-2 mt-4">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg"
        >
          <label className="flex items-center gap-3 cursor-pointer flex-1">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onAlternarConcluida(tarefa.id)}
              className="w-4 h-4 text-blue-600 rounded cursor-pointer"
            />
            <span className={tarefa.concluida ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}>
              {tarefa.texto}
            </span>
          </label>
          <button
            onClick={() => onRemoverTarefa(tarefa.id)}
            className="text-red-600 hover:text-red-800 text-xs font-semibold px-2 py-1 cursor-pointer"
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}
