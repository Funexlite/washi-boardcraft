import { useRef, useState } from "react";

// Shows text, or an input while `editing` is true.
export default function EditableText({ value, editing, onSave, onCancel, className = "" }) {
  return editing ? (
    <EditInput value={value} onSave={onSave} onCancel={onCancel} />
  ) : (
    <span className={`wrap-break-word ${className}`}>{value}</span>
  );
}

function EditInput({ value, onSave, onCancel }) {
  const [draft, setDraft] = useState(value);
  const finished = useRef(false); 

  const finish = (save) => {
    if (finished.current) return;
    finished.current = true;
    save && draft.trim() ? onSave(draft.trim()) : onCancel();
  };

  return (
    <input
      autoFocus
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onFocus={(e) => e.target.select()}
      onBlur={() => finish(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter") finish(true);
        if (e.key === "Escape") finish(false);
      }}
      aria-label="Edit title"
      className="w-full rounded bg-white/80 px-1.5 py-0.5 text-ink outline-none ring-2 ring-ink/40"
    />
  );
}
