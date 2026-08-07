import { Link, useParams } from "react-router-dom";

function MovieDetails({ movies }) {
  const { title } = useParams();
  const movie = movies.find((item) => item.title === decodeURIComponent(title));

  if (!movie) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Movie not found</h2>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", padding: "1rem" }}>
      <Link to="/" style={{ display: "inline-block", marginBottom: "1rem" }}>
        ← Back to home
      </Link>

      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <div>
          <img
            src={movie.posterURL}
            alt={movie.title}
            style={{ width: "100%", borderRadius: "12px", objectFit: "cover" }}
          />
        </div>

        <div>
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
          <h3>⭐ {movie.rating}</h3>

          {movie.trailerURL ? (
            <div style={{ marginTop: "1rem" }}>
              <h3>Trailer</h3>
              <iframe
                width="100%"
                height="315"
                src={movie.trailerURL}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: "none", borderRadius: "10px" }}
              />
            </div>
          ) : (
            <p>No trailer available.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
