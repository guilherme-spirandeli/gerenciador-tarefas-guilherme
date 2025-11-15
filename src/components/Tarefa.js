import { useContext } from "react";
import { TarefasContext } from "../TarefasContext";

function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <li>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch({ type: "TOGGLE_TAREFA", id: tarefa.id })}
      />
      {tarefa.nome}
    </li>
  );
}

export default Tarefa;
