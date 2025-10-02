import { createContext, useReducer } from 'react';

const MovieContext = createContext();

// Define your initial state
const initialState = {
  movies: [],
  loading: false,
  error: null,
  selectedMovie: null,
}

// Create a movieReducer function to handle the different action types
function movieReducer(state, action) {
  switch (action.type) {
    case 'SEARCH_MOVIES_REQUEST':   
          return { ...state, loading: true, error: null };
    case 'SEARCH_MOVIES_SUCCESS':
      return { ...state, loading: false, movies: action.payload };
    case 'SET_MOVIE_DETAILS':
  return { ...state, loading: false, selectedMovie: action.payload };
    case 'SEARCH_MOVIES_FAILURE':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

// Create a MovieProvider function that uses your reducer
function MovieProvider({ children }) {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  return (
    <MovieContext.Provider value={{ state, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
}
   
export { MovieContext, MovieProvider };     // Export the Movie Context and the Movie Provider
