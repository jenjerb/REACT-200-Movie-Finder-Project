import { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';
import MovieCard from './MovieCard'; // assuming you have this

const SearchResults = () => {
  const { state } = useContext(MovieContext);
  const { movies, loading, error } = state;

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!movies || movies.length === 0) return <p>No results found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default SearchResults;
