import { Eye, EyeOff } from "lucide-react";

export function EyeToggle({ visible, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? "Hide password" : "Show password"}
      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 transition hover:text-white"
    >
      {visible ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );
}

export default function AuthInput({
  id,
  label,
  icon,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  rightSlot,
  prefix,
  maxLength,
  inputMode,
  labelAction,
}) {
  const IconComponent = icon;

  let borderClass = "border-white/15 focus:border-accent focus:ring-accent";
  if (error) {
    borderClass = "border-red-400/70 focus:border-red-400 focus:ring-red-400";
  }

  let paddingClass = "pl-10";
  if (prefix) {
    paddingClass = "pl-[4.6rem]";
  }

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-medium text-white/70">
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        <IconComponent
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50"
        />
        {prefix && (
          <span className="pointer-events-none absolute left-10 top-1/2 -translate-y-1/2 text-sm text-white/80">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          maxLength={maxLength}
          inputMode={inputMode}
          className={
            "w-full rounded-xl border bg-white/10 py-2.5 pr-11 text-sm text-white outline-none transition placeholder:text-white/40 focus:bg-white/15 focus:ring-1 " +
            paddingClass +
            " " +
            borderClass
          }
        />
        {rightSlot}
      </div>

      <p className="mt-1 h-4 text-xs text-red-300">{error}</p>
    </div>
  );
}