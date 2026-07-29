"use client";

interface Props {
  search: string;
  onSearch: (v: string) => void;
}

export default function ResourceFilters({
  search,
  onSearch,
}: Props) {

  return (
    <input
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search resources..."
      className="w-full mb-6 border rounded-xl p-4"
    />
  );
}