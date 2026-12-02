import { useState } from "react";

// Decides "drop before" vs "drop after".
export const isPastMiddle = (e, axis = "y") => {
  const r = e.currentTarget.getBoundingClientRect();
  return axis === "y" ? e.clientY > r.top + r.height / 2 : e.clientX > r.left + r.width / 2;
};

/*
  Two pieces of state drive everything:
    drag: what is being dragged   { type: "card" | "column", id }
    over: where it would land     { columnId, beforeId } for cards, { beforeId } for columns
*/
export function useDragDrop(actions) {
  const [drag, setD] = useState(null);
  const [over, setOver] = useState(null);

  const end = () => {
    setD(null);
    setOver(null);
  };

  // Only update state when the target really changed
  const hover = (next) => setOver((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));

  const source = (type, id) => ({
    draggable: true,
    onDragStart: (e) => {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", id);
      setTimeout(() => setD({ type, id }));
    },
    onDragEnd: end,
  });

  const drop = (e) => {
    e.preventDefault();
    if (drag && over) {
      if (drag.type === "card") actions.moveCard(drag.id, over.columnId, over.beforeId);
      else actions.moveColumn(drag.id, over.beforeId);
    }
    end();
  };

  const allowDrop = (e) => drag && e.preventDefault();

  return { drag, over, setOver: hover, source, drop, allowDrop };
}
