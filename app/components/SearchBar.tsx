"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
    defaultQuery?: string;
}

export default function SearchBar({ defaultQuery = "" }: SearchBarProps) {
    const [query, setQuery] = useState(defaultQuery);
    const router = useRouter();

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedQuery = query.trim();
        if (!trimmedQuery) return;

        // Arahkan pengguna ke URL /search?q=judul-film
        router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    };

    return (
        <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul film (misal: Avengers)..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none"
            />
            <button
                type="submit"
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500"
            >
                Cari
            </button>
        </form>
    );
}
