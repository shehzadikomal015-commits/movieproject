const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;

const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(search = "Batman") {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${search}`,
    {
      cache: "no-store",
    }
  );

  return await response.json();
}

export async function getMovie(id) {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${id}`,
    {
      cache: "no-store",
    }
  );

  return await response.json();
}