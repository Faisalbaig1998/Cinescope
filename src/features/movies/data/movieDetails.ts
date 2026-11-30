import type { MovieDetails } from "../../../types/movie";

export const movieDetails: MovieDetails[] = [
  {
    id: 157336,
    title: "Interstellar",
    overview:
      "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    vote_average: 8.7,
    release_date: "2014-11-05",
    runtime: 169,
    genres: [
      { id: 12, name: "Adventure" },
      { id: 18, name: "Drama" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 27205,
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop_path: null,
    vote_average: 8.4,
    release_date: "2010-07-15",
    runtime: 148,
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
      { id: 12, name: "Adventure" },
    ],
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview:
      "Batman faces his greatest challenge when the Joker creates chaos in Gotham City.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: null,
    vote_average: 8.5,
    release_date: "2008-07-16",
    runtime: 152,
    genres: [
      { id: 18, name: "Drama" },
      { id: 28, name: "Action" },
      { id: 53, name: "Thriller" },
    ],
  },
];
