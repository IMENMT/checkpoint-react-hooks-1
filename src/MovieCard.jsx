import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movie/${encodeURIComponent(movie.title)}`}
      style={{
        width: "250px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px",
        textAlign: "center",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
        }}
      />

      <h2>{movie.title}</h2>

      <p>{movie.description}</p>

      <h3>⭐ {movie.rating}</h3>
    </Link>
  );
}

export default MovieCard;