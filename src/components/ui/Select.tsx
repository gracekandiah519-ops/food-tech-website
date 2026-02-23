interface SelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
}

export default function Select({
  label,
  options,
  value,
  onChange,
  id,
}: SelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const isActive = value !== "All";

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={selectId}
        className="text-xs font-medium text-gray-600"
      >
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`text-sm rounded-lg border px-3 py-1.5 outline-none transition-colors ${
          isActive
            ? "border-[#2D6A4F] bg-[#F0FAF5]"
            : "border-gray-300 bg-white"
        }`}
      >
        <option value="All">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
