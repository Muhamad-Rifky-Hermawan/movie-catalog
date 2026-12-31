import { Suspense } from "react";
import Link from "next/link";
import { searchMovies } from "@/app/lib/tmdb"; // Sesuaikan path import Anda
import MovieCard from "@/app/components/MovieCard";

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

async function SearchResults({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;
    const query = q?.trim() || "";

    // Jika user membuka /search tanpa kata kunci
    if (!query) {
        return (
            <>
                <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <h1 className="text-2xl font-bold">Pencarian Film</h1>
                </div>
                <p className="text-slate-400">
                    Ketik judul film pada kolom di atas untuk mulai mencari.
                </p>
            </>
        );
    }

    const data = await searchMovies(query);

    return (
        <>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <Link
                        href="/"
                        className="mb-2 inline-block text-sm text-sky-400 hover:underline"
                    >
                        ← Kembali ke Beranda
                    </Link>
                    <h1 className="text-2xl font-bold">
                        Hasil pencarian untuk &ldquo;{query}&rdquo;
                    </h1>
                </div>
            </div>

            {data.results.length === 0 ? (
                <p className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-400">
                    Film dengan judul &ldquo;{query}&rdquo; tidak ditemukan. Coba kata kunci lain.
                </p>
            ) : (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {data.results.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </>
    );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
    return (
        <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
            <div className="mx-auto max-w-7xl">
                <Suspense
                    fallback={
                        <div className="py-20 text-center text-slate-400">
                            Sedang mencari film...
                        </div>
                    }
                >
                    <SearchResults searchParams={searchParams} />
                </Suspense>
            </div>
        </main>
    );
}
