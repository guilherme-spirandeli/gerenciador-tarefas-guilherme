import { createContext, useReducer } from "react";

export const TarefasContext = createContext();

const initialState = {
  tarefas: [],
  filtro: "todas",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADICIONAR_TAREFA":
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          { id: Date.now(), nome: action.nome, concluida: false },
        ],
      };

    case "TOGGLE_TAREFA":
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };

    case "ALTERAR_FILTRO":
      return {
        ...state,
        filtro: action.filtro,
      };

    default:
      return state;
  }
}

export function TarefasProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      {children}
    </TarefasContext.Provider>
  );
}
