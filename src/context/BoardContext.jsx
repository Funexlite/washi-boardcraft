import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { boardReducer } from "../state/boardReducer.js";
import { initialBoard } from "../state/initialBoard.js";

const STORAGE_KEY = "washi-boardcraft-v1";
const BoardContext = createContext(null);

function loadBoard() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); 
    return saved?.columnOrder ? saved : initialBoard;
  } catch {
    return initialBoard; // bad JSON, or storage blocked
  }
}

const uid = () => crypto.randomUUID();

export function BoardProvider({ children }) {
  const [board, dispatch] = useReducer(boardReducer, null, loadBoard);

  // Save after every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch {
      /* storage unavailable: the board still works, it just won't be remembered */
    }
  }, [board]);

  // Action creators: components call actions.addCard(columnId, "title") instead of building action objects by hand
  const actions = useMemo(
    () => ({
      addCard: (columnId, title) => dispatch({ type: "addCard", id: uid(), columnId, title }),
      editCard: (id, title) => dispatch({ type: "editCard", id, title }),
      deleteCard: (id) => dispatch({ type: "deleteCard", id }),
      moveCard: (cardId, toColumnId, beforeId = null) => dispatch({ type: "moveCard", cardId, toColumnId, beforeId }),
      addColumn: (title) => dispatch({ type: "addColumn", id: uid(), title }),
      renameColumn: (id, title) => dispatch({ type: "renameColumn", id, title }),
      deleteColumn: (id) => dispatch({ type: "deleteColumn", id }),
      moveColumn: (columnId, beforeId = null) => dispatch({ type: "moveColumn", columnId, beforeId }),
      reset: () => dispatch({ type: "reset" }),
    }),
    [],
  );

  const value = useMemo(() => ({ board, actions }), [board, actions]);
  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}

export function useBoard() {
  const context = useContext(BoardContext);
  if (!context) throw new Error("useBoard must be used inside <BoardProvider>");
  return context;
}
