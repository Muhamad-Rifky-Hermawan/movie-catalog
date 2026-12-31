import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getMovieDetail } from "@/app/lib/tmdb"; // Sesuaikan jika folder lib di luar app

interface MovieDetailPageProps {
    params: Promise<{ id: string }>;
}

// 1. Komponen khusus untuk mengambil & menampilkan data film (dinamis)
async function MovieDetailContent({ params }: MovieDetailPageProps) {
    const { id } = await params;
    const movie = await getMovieDetail(id);

    const backdropUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
        : "/placeholder-poster.png";

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w1280${movie.poster_path}`
        : "/placeholder-poster.png";

    return (
        <>
            {/* Bagian Banner Backdrop */}
            <div className="relative h-72 w-full md:h-96">
                <Image
                    src={backdropUrl}
                    alt={movie.title}
                    fill
                    priority
                    className="object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent" />
            </div>

            {/* Konten Detail Film */}
            <div className="relative mx-auto -mt-36 max-w-5xl px-6 pb-16">
                <Link
                    href="/"
                    className="mb-6 inline-block rounded-lg bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur transition hover:bg-slate-700"
                >
                    ← Kembali ke Beranda
                </Link>

                <div className="flex flex-col gap-8 md:flex-row">
                    {/* Poster Film */}
                    <div className="relative mx-auto aspect-2/3 w-60 shrink-0 overflow-hidden rounded-xl shadow-2xl md:mx-0 md:w-72">
                        <Image
                            src={posterUrl}
                            alt={movie.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Informasi & Sinopsis */}
                    <div className="flex flex-col justify-center">
                        <h1 className="text-3xl font-bold md:text-4xl">{movie.title}</h1>
                        {movie.tagline && (
                            <p className="mt-1 italic text-slate-400">&ldquo;{movie.tagline}&rdquo;</p>
                        )}

                        {/* Rating, Tahun, & Durasi */}
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                            <span className="rounded bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-400">
                                ★ {movie.vote_average.toFixed(1)}
                            </span>
                            <span>{movie.release_date}</span>
                            <span>•</span>
                            <span>{movie.runtime} menit</span>
                        </div>

                        {/* Daftar Genre */}
                        <div className="mt-4 flex flex-wrap gap-2">
                            {movie.genres.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        {/* Sinopsis */}
                        <div className="mt-6">
                            <h2 className="text-lg font-semibold text-white">Sinopsis</h2>
                            <p className="mt-2 leading-relaxed text-slate-300">
                                {movie.overview ||
                                    "Sinopsis dalam bahasa Indonesia belum tersedia untuk film ini."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// 2. Komponen utama halaman yang membungkus konten dinamis dengan <Suspense>
export default function MovieDetailPage({ params }: MovieDetailPageProps) {
    return (
        <main className="min-h-screen bg-slate-950 text-white">
            <Suspense
                fallback={
                    <div className="flex min-h-screen items-center justify-center text-slate-400">
                        Memuat detail film...
                    </div>
                }
            >
                <MovieDetailContent params={params} />
            </Suspense>
        </main>
    );
}
