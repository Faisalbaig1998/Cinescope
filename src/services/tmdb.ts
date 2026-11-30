import type {
  MovieResponse,
  MovieDetails,
  MovieCredits,
  MovieVideo,
} from "../types/movie";
import axios from "axios";

const tmdb = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
  },
});

export const getPopularMovies = async (): Promise<MovieResponse> => {
  const response = await tmdb.get<MovieResponse>("/movie/popular");

  return response.data;
};

export const getDiscoverMovies = async (
  genreId?: number,
  page: number = 1,
): Promise<MovieResponse> => {
  const response = await tmdb.get<MovieResponse>("/discover/movie", {
    params: {
      with_genres: genreId,
      page,
    },
  });

  return response.data;
};

export const searchMovies = async (
  query: string,
  page: number = 1,
): Promise<MovieResponse> => {
  const response = await tmdb.get<MovieResponse>("/search/movie", {
    params: {
      query: query,
      page,
    },
  });

  return response.data;
};

export const getMovieDetails = async (id: number): Promise<MovieDetails> => {
  const response = await tmdb.get<MovieDetails>(`/movie/${id}`);

  return response.data;
};

export const getMovieCredits = async (id: number): Promise<MovieCredits> => {
  const response = await tmdb.get<MovieCredits>(`/movie/${id}/credits`);

  return response.data;
};

export const getSimilarMovies = async (id: number): Promise<MovieResponse> => {
  const response = await tmdb.get<MovieResponse>(`/movie/${id}/similar`);
  return response.data;
};

export const getMovieVideos = async (id: number): Promise<MovieVideo[]> => {
  const response = await tmdb.get<{ results: MovieVideo[] }>(
    `/movie/${id}/videos`,
  );

  return response.data.results;
};

export default tmdb;
