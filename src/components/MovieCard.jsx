import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden text-gray-900 hover:scale-105 transition-transform">
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
        alt={movie.Title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold">{movie.Title}</h3>
        <p className="text-sm text-gray-600">{movie.Year}</p>
        <Link
          to={`/movie/${movie.imdbID}`}
          className="mt-2 inline-block text-teal-600 hover:underline"
        >
          More Info →
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;