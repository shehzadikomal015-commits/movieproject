import { getMovie } from "../../../services/api";

export default async function MovieDetails({ params }) {
  const { id } = await params;

  const movie = await getMovie(id);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-8">

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full rounded-lg shadow-lg"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {movie.Title}
          </h1>

          <p className="mb-3">
            <strong>Release Date:</strong> {movie.Released}
          </p>

          <p className="mb-3">
            <strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}
          </p>

          <p className="mb-3">
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p className="mb-3">
            <strong>Director:</strong> {movie.Director}
          </p>

          <p className="mt-5">
            {movie.Plot}
          </p>
        </div>

      </div>
    </div>
  );
}