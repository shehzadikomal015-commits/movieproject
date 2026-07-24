import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/api";

export default async function Home({ searchParams }) {
  const params = await searchParams;

  const search = params.search || "Batman";

  const data = await searchMovies(search);

  const movies = data.Search || [];

  return (
    <>
      <Navbar />

      <SearchBar />

      <div className="max-w-7xl mx-auto p-6">

        {movies.length === 0 ? (
          <h2 className="text-center text-red-500">
            No Movies Found
          </h2>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}

      </div>
    </>
  );
}