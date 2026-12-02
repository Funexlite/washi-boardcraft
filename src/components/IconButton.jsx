function IconButton({ label, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid size-7 place-items-center rounded text-sm hover:bg-black/10 disabled:opacity-25 disabled:hover:bg-transparent ${className}`}
      {...props}
    />
  );
}

export default IconButton