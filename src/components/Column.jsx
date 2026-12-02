import { Fragment, useState } from "react";
import { useBoard } from "../context/BoardContext.jsx";
import { isPastMiddle } from "../hooks/useDragDrop.js";
import { TAPE_BG } from "../utils/tapes.js";
import AddItem from "./AddItem.jsx";
import Card from "./Card.jsx";
import EditableText from "./EditableText.jsx";
import IconButton from "./IconButton.jsx";

export default function Column({ column, prevColumnId, nextColumnId, dnd }) {
    const { board, actions } = useBoard();
    const [editing, setEditing] = useState(false);
    const { drag, over } = dnd;

    const hover = (e) => {
        if (!drag) return;
        e.preventDefault();
        e.stopPropagation();
        dnd.setOver(
            drag.type === "card"
                ? { columnId: column.id, beforeId: null } // empty space = drop at the bottom
                : { beforeId: isPastMiddle(e, "x") ? nextColumnId : column.id }, // left half / right half
        );
    };

    // Show the drop line before card `id` (or at the end when id is null)
    const showLine = (id) => drag?.type === "card" && over?.columnId === column.id && over.beforeId === id;
    const isTarget = drag?.type === "card" && over?.columnId === column.id;

    const remove = () => {
        const n = column.cardIds.length;
        if (!n || window.confirm(`Delete "${column.title}" and its ${n} card${n > 1 ? "s" : ""}?`)) {
            actions.deleteColumn(column.id);
        }
    };

    return (
        <section
            onDragOver={hover}
            aria-label={column.title}
            className={`w-72 shrink-0 transition-opacity ${drag?.id === column.id ? "opacity-40" : ""}`}
        >
            <header
                {...(editing ? {} : dnd.source("column", column.id))}
                onDoubleClick={() => setEditing(true)}
                className={`group flex cursor-grab items-center gap-1 px-4 py-2 font-display text-lg text-ink [clip-path:polygon(0_0,100%_0,97%_50%,100%_100%,0_100%,3%_50%)] rotate-[-0.6deg] ${TAPE_BG[column.tape]}`}
            >
                <h2 className="min-w-0 flex-1">
                    <EditableText
                        value={column.title}
                        editing={editing}
                        onSave={(title) => {
                            actions.renameColumn(column.id, title);
                            setEditing(false);
                        }}
                        onCancel={() => setEditing(false)}
                    />
                </h2>
                <span className="font-sans text-sm opacity-60">{column.cardIds.length}</span>
                <IconButton label="Rename column" onClick={() => setEditing(true)} className="opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">✎</IconButton>
                <IconButton label="Delete column" onClick={remove} className="opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">✕</IconButton>
            </header>

            <div
                className={`mt-3 flex min-h-24 flex-col gap-3 rounded-2xl bg-white/4 p-3 ring-1 transition ${isTarget ? "ring-2 ring-paper/50" : "ring-white/10"
                    }`}
            >
                {column.cardIds.map((id, i) => (
                    <Fragment key={id}>
                        {showLine(id) && <div className="h-1 shrink-0 rounded-full bg-paper" />}
                        <Card
                            card={board.cards[id]}
                            columnId={column.id}
                            tape={column.tape}
                            nextCardId={column.cardIds[i + 1] ?? null}
                            dnd={dnd}
                            // `prevColumnId && fn` is null when there's no column that way, which disables the button
                            onMoveLeft={prevColumnId && (() => actions.moveCard(id, prevColumnId))}
                            onMoveRight={nextColumnId && (() => actions.moveCard(id, nextColumnId))}
                        />
                    </Fragment>
                ))}
                {showLine(null) && <div className="h-1 shrink-0 rounded-full bg-paper" />}

                {!column.cardIds.length && !drag && <p className="py-3 text-center text-sm text-paper/40">Nothing here yet</p>}
                <AddItem label="Add card" placeholder="What needs doing?" onAdd={(title) => actions.addCard(column.id, title)} />
            </div>
        </section>
    );
}
