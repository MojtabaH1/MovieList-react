import { useState } from "react";
import AddMovieForm from "./AddMovieForm";
import MovieList from "./MovieList";

function MovieApplication() {
  const [movies, setMovies] = useState([]);

  function addMovie(title, rating) {
    const newMovie = { id: Date.now(), title: title, rating: rating };
    setMovies([...movies, newMovie]);
  }

  function deleteMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  function sortByTitle() {
    const sorted = [...movies].sort((a, b) => a.title.localeCompare(b.title));
    setMovies(sorted);
  }

  function sortByRating() {
    const sorted = [...movies].sort((a, b) => b.rating - a.rating);
    setMovies(sorted);
  }

  return (
    <div className="container">
      <h1>Min filmlista</h1>

      <AddMovieForm onAdd={addMovie} />

      <hr />

      <h2>Filmer</h2>

      <button className="btn btn-secondary me-2" onClick={sortByTitle}>
        Sortera A-Ö
      </button>
      <button className="btn btn-secondary" onClick={sortByRating}>
        Sortera efter betyg
      </button>

      <MovieList movies={movies} onDelete={deleteMovie} />
    </div>
  );
}

export default MovieApplication;
