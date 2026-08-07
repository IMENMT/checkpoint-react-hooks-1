import { useState } from "react";

function AddMovie({ addMovie }) {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailerURL: "",
  });

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]:
        e.target.name === "rating"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !movie.title ||
      !movie.description ||
      !movie.posterURL ||
      !movie.rating
    ) {
      return;
    }

    addMovie(movie);

    setMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
      trailerURL: "",
    });
  };

  return (
    <div className="add-movie-card">
      <div className="section-title">
        <h2>Add a movie</h2>
        <p>Share a new film with your collection</p>
      </div>

      <form className="add-movie-form" onSubmit={handleSubmit}>
        <div className="input-grid">
          <input
            className="full-width"
            name="title"
            placeholder="Title"
            value={movie.title}
            onChange={handleChange}
          />

          <input
            className="full-width"
            name="description"
            placeholder="Description"
            value={movie.description}
            onChange={handleChange}
          />

          <input
            name="posterURL"
            placeholder="Poster URL"
            value={movie.posterURL}
            onChange={handleChange}
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating"
            value={movie.rating}
            onChange={handleChange}
          />

          <input
            name="trailerURL"
            placeholder="Trailer URL"
            value={movie.trailerURL}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;