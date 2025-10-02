import { useNavigate } from 'react-router-dom';

const MoviePreview = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  return (
    <div className="movie-preview">
      <img src={movie.poster} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>{movie.year}</p>
      <button onClick={handleClick}>View Details</button>
    </div>
  );
};

export default MoviePreview;
