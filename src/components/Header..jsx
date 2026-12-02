import { useBoard } from "../context/BoardContext.jsx";

export default function Header() {
  const { board, actions } = useBoard();

  // Derived values: worked out on every render, never stored
  const total = Object.keys(board.cards).length;
  const done = board.columns[board.columnOrder.at(-1)]?.cardIds.length ?? 0; 
  const percent = total ? (done / total) * 100 : 0;

  const reset = () =>
    window.confirm("Reset the board to the starter cards? Your changes will be lost.") && actions.reset();

  return (
    <header className="flex flex-wrap items-end justify-between gap-4 px-6 py-6">
      <div>
        <h1 className="inline-block bg-tape-mustard px-4 py-1 font-display text-3xl text-ink [clip-path:polygon(0_0,100%_0,98%_50%,100%_100%,0_100%,2%_50%)] -rotate-2">
          Washi
        </h1>
        <p className="mt-3 max-w-md text-sm text-paper/60">
          Drag cards between columns. Drag a tape label to reorder columns. Double-click anything to rename it.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm" title="Cards in the last column count as done">
          <p>
            <b className="font-display text-xl">{done}</b> of {total} done
          </p>
          <div className="mt-1 h-2 w-40 rounded-full bg-white/10">
            <div className="h-full rounded-full bg-tape-mint transition-all" style={{ width: `${percent}%` }} />
          </div>
        </div>
        <button onClick={reset} className="rounded-lg border border-white/20 px-3 py-1.5 text-sm hover:bg-white/10">
          Reset
        </button>
      </div>
    </header>
  );
}
