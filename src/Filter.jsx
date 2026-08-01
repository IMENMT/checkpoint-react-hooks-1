function Filter({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) {
  return (
    <div className="filter-card">
      <div className="section-title">
        <h2>Find a movie</h2>
        <p>Search by title or minimum rating</p>
      </div>

      <div className="filter-controls">
        <input
          type="text"
          placeholder="Search by title"
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minimum Rating"
          min="1"
          max="5"
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
        />
      </div>
    </div>
  );
}

export default Filter;