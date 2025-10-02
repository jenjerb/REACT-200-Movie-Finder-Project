import { useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { MovieContext } from '../context/MovieContext';
import { useNavigate } from 'react-router-dom';


// Create the enpoint variable
const omdb_endpoint = '/api/movie';   // The call request should be to '/api/movie/{movie-id}'

const MovieDetails = () => {
const { id } = useParams();          // get the ':id' from the route using the useParams hook
const { state, dispatch } = useContext(MovieContext);  // Get state and dispatch from context
const { selectedMovie, loading, error } = state;
const movie = selectedMovie;  // Access selectedMovie from state
const navigate = useNavigate();


  useEffect(() => {                   // Fetch movie details on mount
    const fetchMovieDetails = async () => {  // Logic to fetch movie details 
      dispatch({ type: 'SEARCH_MOVIES_REQUEST' });   // Dispatch corresponding actions

      try {
        const response = await fetch(`/api/movie/${id}`);
        const data = await response.json();
        console.log("Movie details response:", data);


        if (response.ok) {
          // dispatch({ type: 'SEARCH_MOVIES_SUCCESS', payload: [data] }); // wrap in array if needed
          dispatch({ type: 'SET_MOVIE_DETAILS', payload: data });
        } else {
          dispatch({ type: 'SEARCH_MOVIES_FAILURE', payload: data.error || 'Movie not found' });
        }
      } catch (err) {
        dispatch({ type: 'SEARCH_MOVIES_FAILURE', payload: err.message });
      }
    };
    fetchMovieDetails();
  }, [id, dispatch]);

  // Handle errors
  if (loading) return <p>Loading movie details...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!movie) return <p>Movie not found.</p>;



  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-gray-800 text-white p-6 flex flex-col items-center">
      <div className="max-w-4xl w-full bg-white text-gray-900 rounded-lg shadow-lg overflow-hidden md:flex">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-full md:w-1/3 h-auto object-cover"
        />
        <div className="p-6 md:w-2/3">
          <h2 className="text-2xl font-bold mb-4">{movie.Title}</h2>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p className="mt-4"><strong>Plot:</strong> {movie.Plot}</p>
        </div>
      </div>

      <button
        onClick={() => navigate('/')}
        className="mt-6 bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700 transition-colors"
      >
        ← Back to Search
      </button>
    </div>
  );
};

export default MovieDetails;
