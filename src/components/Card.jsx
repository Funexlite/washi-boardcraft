import { useState } from "react";
import { useBoard } from "../context/BoardContext.jsx";
import { isPastMiddle } from "../hooks/useDragDrop.js";
import { TAPE_BG } from "../utils/tapes.js";
import EditableText from "./EditableText.jsx";
import IconButton from "./IconButton.jsx";

export default function Card({ card, columnId, tape, nextCardId, dnd, onMoveLeft, onMoveRight }) {
  const { actions } = useBoard();
  const [editing, setEditing] = useState(false);

  const tilt = (([...card.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 5) - 2) * 0.4;

  // While a card is dragged over this one, decides whether it would land before or after it
  const hover = (e) => {
    if (dnd.drag?.type !== "card") return;
    e.preventDefault();
    e.stopPropagation(); 
    dnd.setOver({ columnId, beforeId: isPastMiddle(e) ? nextCardId : card.id });
  };

  return (
    <article
      {...(editing ? {} : dnd.source("card", card.id))} // an input inside a draggable is hard to use
      onDragOver={hover}
      onDoubleClick={() => setEditing(true)}
      style={{ "--tilt": `${tilt}deg` }}
      className={`group relative cursor-grab rounded-md bg-paper p-3 pt-4 text-ink shadow-card transition rotate-(--tilt) hover:rotate-0 active:cursor-grabbing ${
        dnd.drag?.id === card.id ? "opacity-40" : ""
      }`}
    >

      {/* a little strip of tape in the column's color, holding the card down */}
      <span className={`absolute -top-1.5 left-1/2 h-3 w-10 -translate-x-1/2 rounded-sm opacity-80 ${TAPE_BG[tape]}`} />

      <EditableText
        value={card.title}
        editing={editing}
        onSave={(title) => {
          actions.editCard(card.id, title);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />

      <div className="mt-2 flex justify-end gap-0.5 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
        <IconButton label="Move to previous column" onClick={onMoveLeft} disabled={!onMoveLeft}>←</IconButton>
        <IconButton label="Move to next column" onClick={onMoveRight} disabled={!onMoveRight}>→</IconButton>
        <IconButton label="Edit card" onClick={() => setEditing(true)}>✎</IconButton>
        <IconButton label="Delete card" onClick={() => actions.deleteCard(card.id)}>✕</IconButton>
      </div>
    </article>
  );
}
