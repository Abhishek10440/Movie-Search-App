function SearchBar({
  search,
  setSearch,
  handleSearch,
  suggestions = [],
  onSuggestionSelect,
  quickFilters = [],
  onQuickFilterSelect,
}) {
  return (
    <div className="search-panel">
      <form
        className="search-form"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search movies, series, cast titles..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <button type="submit">
          Search
        </button>
      </form>

      {suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map((movie) => (
            <button
              key={movie.imdbID}
              type="button"
              className="suggestion-item"
              onClick={() =>
                onSuggestionSelect(movie.Title)
              }
            >
              <span>{movie.Title}</span>

              <small>
                {movie.Year}
                {" • "}
                {movie.Type}
              </small>
            </button>
          ))}
        </div>
      )}

      <div className="quick-filters">
        {quickFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            className="quick-filter"
            onClick={() =>
              onQuickFilterSelect(filter)
            }
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
