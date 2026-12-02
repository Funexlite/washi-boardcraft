import { Fragment } from "react";
import { useBoard } from "../context/BoardContext.jsx";
import { useDragDrop } from "../hooks/useDragDrop.js";
import AddItem from "./AddItem.jsx";
import Column from "./Column.jsx";

export default function Board() {
  const { board, actions } = useBoard();
  const dnd = useDragDrop(actions); 
  const { columnOrder, columns } = board;

  const showLine = (id) => dnd.drag?.type === "column" && dnd.over?.beforeId === id;
  const line = <div className="w-1 shrink-0 self-stretch rounded-full bg-paper" />;

  return (
    // Every drop, from anywhere inside the board, ends up in this single onDrop
    <div onDragOver={dnd.allowDrop} onDrop={dnd.drop} className="flex items-start gap-5 overflow-x-auto px-6 pb-12 pt-2">
      {columnOrder.map((id, i) => (
        <Fragment key={id}>
          {showLine(id) && line}
          <Column
            column={columns[id]}
            prevColumnId={columnOrder[i - 1] ?? null}
            nextColumnId={columnOrder[i + 1] ?? null}
            dnd={dnd}
          />
        </Fragment>
      ))}
      {showLine(null) && line}

      {/* The "Add column" tile doubles as the "drop at the far end" zone for column drags */}
      <div
        className="w-72 shrink-0"
        onDragOver={(e) => {
          if (dnd.drag?.type !== "column") return;
          e.preventDefault();
          dnd.setOver({ beforeId: null });
        }}
      >
        <div className="rounded-2xl border-2 border-dashed border-white/15 p-2">
          <AddItem label="Add column" placeholder="Column name" onAdd={actions.addColumn} />
        </div>
      </div>
    </div>
  );
}
