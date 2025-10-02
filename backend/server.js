import express from 'express';
import axios from 'axios';
const app = express();

import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.OMDB_API_KEY;

app.get('/api/movie/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const response = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`);
     const data = response.data;

     console.log('OMDb response:', data);

    if (data.Response === "True") {
    res.json(data);
    } else {
      res.status(404).json({ error: data.Error || 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch movie data' });
  }
});

app.get('/api/search', async (req, res) => {
  const { query } = req.query;
  try {
    const response = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
    const data = response.data;

    if (data.Response === "True") {
      res.json({ movies: data.Search });
    } else {
      res.status(404).json({ error: data.Error || 'No movies found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

export default app;
