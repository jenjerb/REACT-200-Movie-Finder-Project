import { useState, useEffect, useContext } from 'react';  // import necessary hooks
import { MovieContext } from '../context/MovieContext';  // import context
import MoviePreview from '../components/MoviePreview'; // import components
import { useNavigate } from 'react-router-dom';
import '../index.css';

const apiKey = import.meta.env.VITE_OMDB_API_KEY;


const omdb_endpoint = '/api/search';   //endpoint variable
const featuredIDs = [
  'tt0111161', // Shawshank Redemption
  'tt0068646', // The Godfather
  'tt0071562', // The Godfather Part II
  'tt0468569', // The Dark Knight
  'tt0109830', // Forrest Gump
  'tt0133093', // The Matrix
  'tt1375666', // Inception
  'tt0110912', // Pulp Fiction
];

const Home = () => {
const navigate = useNavigate();
const [searchTerm, setSearchTerm] = useState('');  // Create a state for the search term.
const { state, dispatch } = useContext(MovieContext);  // Get state and dispatch from the context.
const { movies, loading, error } = state;

const [floatingPosters, setFloatingPosters] = useState([]);
const [currentIndex, setCurrentIndex] = useState(0);

// carousel logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredIDs.length);
    }, 3000); // change every 3 seconds
    return () => clearInterval(interval);
  }, [featuredIDs.length]);

  const currentPosterId = featuredIDs[currentIndex];

  // fetch featured posters
useEffect(() => {
  const fetchPosters = async () => {
    const results = await Promise.all(
      featuredIDs.map(id =>
        fetch(`/api/movie/${id}`).then(res => res.json())
      )
    );
    const posters = results
      .filter(movie => movie.Poster && movie.Poster !== 'N/A')
      .map(movie => movie.Poster);
    setFloatingPosters(posters);
  };

  fetchPosters();
}, []);
  
   
const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    dispatch({ type: 'SEARCH_MOVIES_REQUEST' });

    try {
      const response = await fetch(`${omdb_endpoint}?query=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();

          //console.log("Search response:", data);
          console.log('Movie details response:', JSON.stringify(data, null, 2));

if (response.ok && data.movies) {
  dispatch({ type: 'SEARCH_MOVIES_SUCCESS', payload: data.movies });
  navigate('/search'); // ✅ if using a separate route
} else {
  dispatch({ type: 'SEARCH_MOVIES_FAILURE', payload: data.Error || 'No movies found' });
}

    } catch (err) {
      dispatch({ type: 'SEARCH_MOVIES_FAILURE', payload: err.message });
    }
  };


return (
<>
      {/* 🎞 Featured Poster Carousel */}
      <div className="flex justify-center items-center h-[500px] bg-gray-900">
        <img
          src={`https://img.omdbapi.com/?i=${currentPosterId}&apikey=${apiKey}`}
          alt="Featured Poster"
          className="w-[300px] h-[450px] object-cover rounded-lg shadow-lg transition-opacity duration-500"
        />
      </div>

      {/* 🧠 Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center bg-gradient-to-b from-black/60 via-gray-800/40 to-transparent">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Movie Finder</h1>
        <p className="text-lg text-indigo-600 mb-8 max-w-xl">Discover your next favorite film. Search by title.</p>
        <p className="text-lg text-indigo-600 mb-8 max-w-xl">Explore cast, plot and more.</p>
      </div>


       {/* 🔍 Search Form */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6 w-full max-w-3xl mx-auto">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:flex-1 border border-gray-300 rounded px-4 py-2 text-gray-900"
        />
        <button type="submit" className="ml-2 bg-black text-white px-4 py-2 rounded hover:bg-teal-700">
          Search
        </button>
      </form>

      {/* 🌀 Loading/Error Feedback */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}


      {/* 🎬 Movie List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
              alt={movie.Title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-600 mb-2">{movie.Title}</h3>
              <p className="text-sm text-gray-600 mb-4">{movie.Year}</p>
              <button
                onClick={() => navigate(`/movie/${movie.imdbID}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                More Information
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;