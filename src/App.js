import { useContext, useState } from "react";
import { TarefasProvider, TarefasContext } from "./TarefasContext";
import ListaDeTarefas from "./components/ListaDeTarefas";

function AppContent() {
  const [texto, setTexto] = useState("");
  const { dispatch } = useContext(TarefasContext);

  function adicionarTarefa() {
    if (texto.trim() === "") return;
    dispatch({ type: "ADICIONAR_TAREFA", nome: texto });
    setTexto("");
  }

  return (
    <div style={{ margin: 20 }}>
      <h1>Gerenciador de Tarefas</h1>

      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={adicionarTarefa}>Adicionar</button>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => dispatch({ type: "ALTERAR_FILTRO", filtro: "todas" })}
        >
          Todas
        </button>
        <button
          onClick={() =>
            dispatch({ type: "ALTERAR_FILTRO", filtro: "concluidas" })
          }
        >
          Concluídas
        </button>
        <button
          onClick={() =>
            dispatch({ type: "ALTERAR_FILTRO", filtro: "pendentes" })
          }
        >
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <AppContent />
    </TarefasProvider>
  );
}

export default App;
