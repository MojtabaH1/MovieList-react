import Movie from "./Movie";

function MovieList({ movies, onDelete }) {
  return (
    <ul id="movies">
      {movies.map((movie) => (
        <Movie key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default MovieList;
