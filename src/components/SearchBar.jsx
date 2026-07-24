"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();

    if (!search.trim()) return;

    router.push(`/?search=${search}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="max-w-7xl mx-auto flex gap-4 p-6"
    >
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 border rounded-lg px-4 py-2"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Search
      </button>
    </form>
  );
}