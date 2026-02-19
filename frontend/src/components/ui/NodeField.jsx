export function NodeField({
  id,
  label,
  type = 'text', // 'text' | 'select' | 'textarea'
  value,
  onChange,
  options = [],
  placeholder = '',
  className = '',
  textareaRef
}) {
  return (
    <label htmlFor={id} className={`flex flex-col gap-1 text-xs text-[color:var(--text-1)] ${className}`}>
      <span className="font-medium">{label}</span>
      {type === 'select' ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="nodrag rounded-md border px-2 py-1 bg-inherit border-[color:var(--border-0)] focus:outline-none focus:ring-1 ring-indigo-100 "
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={id}
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="nodrag rounded-md border px-2 py-1 bg-inherit border-[color:var(--border-0)] focus:outline-none focus:ring-1 ring-indigo-100 resize-none overflow-hidden break-words w-full"
          // style={{"field-sizing": "content", "height": "auto"}} //dynamic width
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="nodrag rounded-md border px-2 py-1 bg-inherit border-[color:var(--border-0)] focus:outline-none focus:ring-1 ring-indigo-100"
        />
      )}
    </label>
  );
}
