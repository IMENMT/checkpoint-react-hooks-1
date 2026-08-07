import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieDetails from "./MovieDetails";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief enters dreams to steal secrets.",
      posterURL:
        "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
      rating: 5,
      trailerURL: "https://www.youtube.com/embed/8hP9D6kZseM",
    },
    {
      title: "Breaking Bad",
      description: "A chemistry teacher becomes a drug kingpin.",
      posterURL:
        "https://m.media-amazon.com/images/I/81t2CVWEsUL._AC_SY679_.jpg",
      rating: 5,
      trailerURL: "https://www.youtube.com/embed/HhesaQXLuRY",
    },
    {
      title: "Avatar",
      description: "A marine explores Pandora.",
      posterURL:
        "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
      rating: 4,
      trailerURL: "https://www.youtube.com/embed/5PSNL1qE6VY",
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      (ratingFilter === "" || movie.rating >= Number(ratingFilter))
  );

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <div className="app-shell">
              <header className="app-header">
                <p className="eyebrow">Your movie collection</p>
                <h1>🎬 Movie App</h1>
                <p className="subtitle">
                  Add a new title and search your favorites instantly.
                </p>
              </header>

              <div className="controls-panel">
                <Filter
                  titleFilter={titleFilter}
                  setTitleFilter={setTitleFilter}
                  ratingFilter={ratingFilter}
                  setRatingFilter={setRatingFilter}
                />

                <AddMovie addMovie={addMovie} />
              </div>

              <MovieList movies={filteredMovies} />
            </div>
          }
        />
        <Route path="/movie/:title" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;