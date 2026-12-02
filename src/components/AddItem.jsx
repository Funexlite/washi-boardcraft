import { useState } from "react";

// A button that turns into a one-line form
export default function AddItem({ label, placeholder, onAdd }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (text.trim()) onAdd(text.trim());
    setText(""); 
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-xl px-3 py-2 text-left text-sm text-paper/70 hover:bg-white/10 hover:text-paper"
      >
        + {label}
      </button>
    );
  }

  return (
    <form onSubmit={submit}>
      <input
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        onBlur={() => !text.trim() && setOpen(false)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full rounded-lg bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-ink/40"
      />
      <p className="mt-1 px-1 text-xs text-paper/50">Enter to add · Esc to close</p>
    </form>
  );
}
