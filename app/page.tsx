import { Suspense } from "react";
import { getMoviesByCategory, MovieCategory } from "@/app/lib/tmdb"; // Sesuaikan path
import MovieCard from "@/app/components/MovieCard";

interface HomePageProps {
  searchParams: Promise<{ category?: string }>;
}

const CATEGORY_TITLES: Record<MovieCategory, string> = {
  popular: "Film Populer Saat Ini",
  now_playing: "Sedang Tayang di Bioskop",
  top_rated: "Film dengan Rating Tertinggi",
  upcoming: "Film yang Akan Datang",
};

async function MovieCatalog({ searchParams }: HomePageProps) {
  const { category } = await searchParams;

  // Validasi agar kategori dari URL aman dan sesuai tipe data
  const validCategories: MovieCategory[] = [
    "popular",
    "now_playing",
    "top_rated",
    "upcoming",
  ];
  const currentCategory: MovieCategory = validCategories.includes(
    category as MovieCategory
  )
    ? (category as MovieCategory)
    : "popular";

  const data = await getMoviesByCategory(currentCategory);

  return (
    <>
      {/* Header & Kolom Pencarian */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          {CATEGORY_TITLES[currentCategory]}
        </h1>
      </div>

      {/* Grid Daftar Film */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <Suspense
          fallback={
            <div className="py-20 text-center text-slate-400">
              Memuat katalog film...
            </div>
          }
        >
          <MovieCatalog searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
