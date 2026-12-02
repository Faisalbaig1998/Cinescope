import type { KeyboardEvent } from "react";
import { memo } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  margin?: string;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
};

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  onKeyDown,
  margin,
}: SearchBarProps) {
  return (
    <div className="mt-6 flex justify-center">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className={`w-4/5 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white outline-none focus:border-amber-400 ${margin}`}
      />
    </div>
  );
}

export default memo(SearchBar);
