import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/app/types/movie";

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "/placeholder-poster.png"; // Siapkan gambar cadangan di folder public/ jika poster kosong

    return (
        <Link
            href={`/movie/${movie.id}`}
            className="group overflow-hidden rounded-xl bg-slate-900 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="relative aspect-2/3 w-full overflow-hidden bg-slate-800">
                <Image
                    src={imageUrl}
                    alt={movie.title}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                />
            </div>
            <div className="p-4">
                <h2 className="line-clamp-1 text-base font-semibold text-white group-hover:text-sky-400">
                    {movie.title}
                </h2>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                    <span>{movie.release_date?.split("-")[0] || "N/A"}</span>
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 font-medium text-amber-400">
                        ★ {movie.vote_average.toFixed(1)}
                    </span>
                </div>
            </div>
        </Link>
    );
}
