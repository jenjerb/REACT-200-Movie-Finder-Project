import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MovieDetails from './components/MovieDetails';
import SearchResults from './components/SearchResults';



function App() {
  return (
    <Router>
      <div className="app">
        <h1>Movie Finder</h1>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/search' element={<SearchResults />} />
          <Route path='/movie/:id' element={<MovieDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

