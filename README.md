# Gerenciador de Tarefas - Lifting State Up e useEffect

## Reflexão: Array de Dependências do `useEffect` e Fluxo no Lifting State Up

### 1. O que acontece se omitirmos o array de dependências do `useEffect`?
Quando omitimos o segundo argumento (o array de dependências `[]`) do `useEffect`, o React executa a função de efeito **após todas as renderizações** do componente (tanto na montagem inicial quanto a cada atualização de qualquer estado ou propriedade). 

As principais consequências disso são:
* **Perda de performance:** Operações pesadas ou chamadas externas rodam sem necessidade a cada pequena mudança na tela.
* **Risco de loop infinito:** Se o `useEffect` sem array de dependências atualizar algum estado internamente (`setState`), essa atualização dispara uma nova renderização, que roda o `useEffect` novamente, travando a aplicação em um ciclo infinito.

### 2. Como funciona o fluxo de dados no *Lifting State Up*?
No React, os dados fluem sempre em uma única direção (de cima para baixo, do componente pai para os filhos). Quando dois componentes irmãos precisam compartilhar ou manter sincronizado o mesmo dado, elevamos (*lifting*) esse estado para o **componente pai em comum**:
1. **O estado mora no Pai:** O componente pai declara o `useState` e passa o valor atual para os filhos através de `props` (fluxo descendente).
2. **Eventos sobem via funções (callbacks):** O componente pai também envia funções atualizadoras via `props` para os filhos. Quando o usuário interage com um filho (por exemplo, digitando no input), o filho chama essa função recebida do pai, que atualiza o estado central e re-renderiza todos os filhos com o novo valor sincronizado.
