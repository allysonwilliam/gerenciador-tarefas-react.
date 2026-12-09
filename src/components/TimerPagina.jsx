import { useState, useEffect } from 'react';

export function TimerPagina() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-mono">
      Tempo na página: {segundos}s
    </div>
  );
}
