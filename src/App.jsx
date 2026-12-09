import { useState, useEffect } from 'react';
import { PerfilInput } from './components/PerfilInput';
import { PerfilSaudacao } from './components/PerfilSaudacao';
import { FormularioTarefa } from './components/FormularioTarefa';
import { ListaTarefas } from './components/ListaTarefas';
import { TimerPagina } from './components/TimerPagina';

export function App() {
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar Lifting State Up', concluida: true },
    { id: 2, texto: 'Praticar useEffect com cleanup', concluida: false },
  ]);

  const pendentes = tarefas.filter((t) => !t.concluida).length;

  useEffect(() => {
    document.title = pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`;
  }, [pendentes]);

  function adicionarTarefa(texto) {
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }]);
  }

  function alternarConcluida(id) {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)));
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 pb-12">
      <header className="bg-blue-700 text-white py-5 px-4 shadow mb-8">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-bold">Gerenciador de Tarefas & useEffect</h1>
          <TimerPagina />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 space-y-8">
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-lg font-bold text-gray-800">Parte 1 – Lifting State Up (Irmãos Compartilhando Estado)</h2>
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <PerfilInput nomeUsuario={nomeUsuario} onAlterarNome={setNomeUsuario} />
            <PerfilSaudacao nomeUsuario={nomeUsuario} />
          </div>
        </section>

        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">Parte 2 – Gerenciador de Tarefas</h2>
            <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Pendentes: {pendentes}
            </span>
          </div>
          <FormularioTarefa onAdicionarTarefa={adicionarTarefa} />
          <ListaTarefas
            tarefas={tarefas}
            onAlternarConcluida={alternarConcluida}
            onRemoverTarefa={removerTarefa}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
