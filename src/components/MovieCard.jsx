import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.imdbID}`}>
      <div className="border rounded-lg shadow-md hover:shadow-xl transition duration-300 cursor-pointer overflow-hidden">

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-80 object-cover"
        />

        <div className="p-4">
          <h2 className="font-bold text-lg">
            {movie.Title}
          </h2>

          <p className="text-gray-600">
            {movie.Year}
          </p>
        </div>

      </div>
    </Link>
  );
}