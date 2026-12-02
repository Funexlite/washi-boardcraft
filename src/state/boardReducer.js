import { TAPES } from "../utils/tapes.js";
import { initialBoard } from "./initialBoard.js";

// Small pure helpers. None of them change their input, they return copies.
const placeBefore = (list, item, beforeId) => {
  const rest = list.filter((x) => x !== item);
  const at = beforeId ? rest.indexOf(beforeId) : rest.length;
  return [...rest.slice(0, at), item, ...rest.slice(at)];
};

// A copy of an object without the given keys
const omit = (obj, keys) => Object.fromEntries(Object.entries(obj).filter(([key]) => !keys.includes(key)));

// A copy of the columns object with `fn` applied to every column
const mapColumns = (columns, fn) =>
  Object.fromEntries(Object.entries(columns).map(([id, column]) => [id, fn(column)]));

/*
  The reducer: (currentBoard, action) => newBoard.
  ids are created before dispatching.
*/
export function boardReducer(state, action) {
  switch (action.type) {
    case "addCard": {
      const { id, columnId, title } = action;
      const column = state.columns[columnId];
      return {
        ...state,
        cards: { ...state.cards, [id]: { id, title } },
        columns: { ...state.columns, [columnId]: { ...column, cardIds: [...column.cardIds, id] } },
      };
    }
    case "editCard":
      return { ...state, cards: { ...state.cards, [action.id]: { ...state.cards[action.id], title: action.title } } };

    case "deleteCard":
      return {
        ...state,
        cards: omit(state.cards, [action.id]),
        columns: mapColumns(state.columns, (col) => ({ ...col, cardIds: col.cardIds.filter((id) => id !== action.id) })),
      };

    case "moveCard": {
      const { cardId, toColumnId, beforeId } = action;
      if (cardId === beforeId) return state; // dropped on itself
      return {
        ...state,
        columns: mapColumns(state.columns, (col) => ({
          ...col,
          cardIds:
            col.id === toColumnId
              ? placeBefore(col.cardIds, cardId, beforeId) // insert into the target column
              : col.cardIds.filter((id) => id !== cardId), // remove from every other column
        })),
      };
    }

    case "addColumn":
      return {
        ...state,
        columnOrder: [...state.columnOrder, action.id],
        columns: {
          ...state.columns,
          [action.id]: { id: action.id, title: action.title, tape: TAPES[state.columnOrder.length % TAPES.length], cardIds: [] },
        },
      };

    case "renameColumn":
      return { ...state, columns: { ...state.columns, [action.id]: { ...state.columns[action.id], title: action.title } } };

    case "deleteColumn":
      return {
        columnOrder: state.columnOrder.filter((id) => id !== action.id),
        columns: omit(state.columns, [action.id]),
        cards: omit(state.cards, state.columns[action.id].cardIds), // its cards go with it
      };

    case "moveColumn":
      return action.columnId === action.beforeId
        ? state
        : { ...state, columnOrder: placeBefore(state.columnOrder, action.columnId, action.beforeId) };

    case "reset":
      return initialBoard;

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
