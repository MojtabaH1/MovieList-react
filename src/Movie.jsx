function Movie({ movie, onDelete }) {
  const stars = "⭐".repeat(movie.rating);

  return (
    <li>
      {movie.title} {stars}
      <button onClick={() => onDelete(movie.id)}>✕</button>
    </li>
  );
}

export default Movie;
