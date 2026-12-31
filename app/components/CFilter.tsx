import Link from "next/link";
import { MovieCategory } from "@/app/lib/tmdb"; // Sesuaikan path import Anda

interface CategoryFilterProps {
    activeCategory: MovieCategory;
}

const CATEGORIES: { id: MovieCategory; label: string }[] = [
    { id: "popular", label: "Populer" },
    { id: "now_playing", label: "Sedang Tayang" },
    { id: "top_rated", label: "Rating Tertinggi" },
    { id: "upcoming", label: "Akan Datang" },
];

export default function CategoryFilter({ activeCategory }: CategoryFilterProps) {
    return (
        <div className="mb-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                    <Link
                        key={cat.id}
                        href={cat.id === "popular" ? "/" : `/?category=${cat.id}`}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive
                                ? "bg-sky-600 text-white shadow-md shadow-sky-500/20"
                                : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:bg-slate-800"
                            }`}
                    >
                        {cat.label}
                    </Link>
                );
            })}
        </div>
    );
}
