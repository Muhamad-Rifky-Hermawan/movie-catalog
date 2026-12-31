"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import SearchBar from "./SearchBar";
import { MovieCategory } from "@/app/lib/tmdb"; // Sesuaikan path import Anda

const CATEGORIES: { id: MovieCategory; label: string }[] = [
    { id: "popular", label: "Populer" },
    { id: "now_playing", label: "Sedang Tayang" },
    { id: "top_rated", label: "Rating Tertinggi" },
    { id: "upcoming", label: "Akan Datang" },
];

export default function Navbar() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Cek kategori aktif hanya jika sedang berada di halaman beranda ("/")
    const activeCategory =
        pathname === "/" ? searchParams.get("category") || "popular" : "";

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-6 py-4">
                {/* Baris Atas: Nama Website & Kolom Pencarian */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <Link
                        href="/"
                        className="text-2xl font-bold tracking-tight text-white transition hover:text-sky-400"
                    >
                        Katalog <span className="text-sky-500">Film</span>
                    </Link>

                    <SearchBar defaultQuery={searchParams.get("q") || ""} />
                </div>

                {/* Baris Bawah: Tombol Filter Kategori */}
                <nav className="mt-4 flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <Link
                                key={cat.id}
                                href={cat.id === "popular" ? "/" : `/?category=${cat.id}`}
                                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${isActive
                                    ? "bg-sky-600 text-white shadow-md shadow-sky-500/20"
                                    : "border border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:bg-slate-800"
                                    }`}
                            >
                                {cat.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
