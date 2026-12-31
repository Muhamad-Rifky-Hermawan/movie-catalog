import { MovieDetail, TMDBResponse } from "@/app/types/movie";

const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies(): Promise<TMDBResponse> {
    const res = await fetch(`${BASE_URL}/movie/popular?language=id-ID&page=1`, {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
        },
        next: { revalidate: 3600 }, // Cache data selama 1 jam agar loading lebih cepat
    });

    if (!res.ok) {
        const errorDetail = await res.text();
        throw new Error(`TMDB Error (${res.status}): ${errorDetail}`);
    }

    return res.json();
}

export async function getMovieDetail(id: string): Promise<MovieDetail> {
    const res = await fetch(`${BASE_URL}/movie/${id}?language=id-ID`, {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
        },
        next: { revalidate: 3600 },
    });

    if (!res.ok) {
        throw new Error("Gagal mengambil detail film dari TMDB");
    }

    return res.json();
}

export async function searchMovies(query: string): Promise<TMDBResponse> {
    const res = await fetch(
        `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=id-ID&page=1`,
        {
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
            },
            next: { revalidate: 3600 },
        }
    );

    if (!res.ok) {
        throw new Error("Gagal mencari data film dari TMDB");
    }

    return res.json();
}

export type MovieCategory = "popular" | "now_playing" | "top_rated" | "upcoming";

export async function getMoviesByCategory(
    category: MovieCategory = "popular"
): Promise<TMDBResponse> {
    const res = await fetch(
        `${BASE_URL}/movie/${category}?language=id-ID&page=1`,
        {
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
            },
            next: { revalidate: 3600 },
        }
    );

    if (!res.ok) {
        throw new Error(`Gagal mengambil data film kategori ${category}`);
    }

    return res.json();
}
