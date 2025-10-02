import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';
import '@testing-library/jest-dom';
import Home from '../src/components/Home';
import { MovieProvider } from '../src/context/MovieContext';
import { MemoryRouter } from 'react-router-dom';

beforeAll(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ Poster: 'https://via.placeholder.com/300x450' }),
    })
  );
});


describe('Express App', () => {
    beforeEach(() => {
        render(<MemoryRouter>
        <MovieProvider>
            <Home />
        </MovieProvider>
        </MemoryRouter>
            );
    });

   
    it('should have an <h1> header element with the content of "Movie Finder"', () => {
        expect(screen.getByRole('heading', { name: /Movie Finder/i })).toBeInTheDocument();

    });
});

