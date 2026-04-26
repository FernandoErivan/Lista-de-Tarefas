import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if(input) {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(indexRemover){
    const novasTarefas = tarefas.filter((_,index) => index !== indexRemover);
    setTarefas(novasTarefas);
  }

  return (
    <div>
      <h1>Minha Lista de Tarefas</h1>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Nova tarefa" />
      <button className="add-button" onClick={adicionarTarefa}>Adicionar</button>
      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
  {tarefa}
  <button onClick={() => removerTarefa(index)}>
    ❌
  </button>
</li>
        ))}
      </ul>
    </div>
  );
} 
export default App;