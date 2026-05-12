import {
  useEffect,
  useState,
} from "react";

import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const API_KEY = "a835d9";

const QUICK_FILTERS = [
  "Avengers",
  "Batman",
  "Harry Potter",
  "Spider-Man",
  "Animation",
];

const FEATURED_ROWS = [
  {
    title: "Trending Adventures",
    query: "Marvel",
  },
  {
    title: "Weekend Thrillers",
    query: "Mission Impossible",
  },
  {
    title: "Family Picks",
    query: "Disney",
  },
];

function Home() {
  const [search, setSearch] =
    useState("");

  const [movies, setMovies] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [suggestions, setSuggestions] =
    useState([]);

  const [featuredMovies, setFeaturedMovies] =
    useState({});

  const [featuredLoading, setFeaturedLoading] =
    useState(true);

  const [favorites, setFavorites] =
    useState([]);

  const fetchMoviesByQuery =
    async (query) => {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      return data.Search;
    };

  useEffect(() => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(savedFavorites);
  }, []);

  useEffect(() => {
    const loadFeaturedMovies =
      async () => {
        try {
          setFeaturedLoading(true);

          const rows = await Promise.all(
            FEATURED_ROWS.map(
              async ({ title, query }) => {
                const results =
                  await fetchMoviesByQuery(
                    query
                  );

                return [
                  title,
                  results.slice(0, 5),
                ];
              }
            )
          );

          setFeaturedMovies(
            Object.fromEntries(rows)
          );
        } catch (err) {
          console.log(err);
        } finally {
          setFeaturedLoading(false);
        }
      };

    loadFeaturedMovies();
  }, []);

  useEffect(() => {
    if (search.trim().length < 2) {
      setSuggestions([]);
      return undefined;
    }

    const timer = setTimeout(
      async () => {
        try {
          const results =
            await fetchMoviesByQuery(
              search
            );

          setSuggestions(
            results.slice(0, 5)
          );
        } catch (err) {
          setSuggestions([]);
        }
      },
      350
    );

    return () =>
      clearTimeout(timer);
  }, [search]);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    try {
      setLoading(true);
      setError("");
      setSuggestions([]);

      const results =
        await fetchMoviesByQuery(search);

      setMovies(results);

    } catch (err) {
      setError(err.message);
      setMovies([]);

    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = (movie) => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    const exists = savedFavorites.find(
      (fav) =>
        fav.imdbID === movie.imdbID
    );

    if (!exists) {
      const nextFavorites = [
        ...savedFavorites,
        movie,
      ];

      localStorage.setItem(
        "favorites",
        JSON.stringify(nextFavorites)
      );

      setFavorites(nextFavorites);
    }
  };

  const isFavorite = (movieId) =>
    favorites.some(
      (movie) =>
        movie.imdbID === movieId
    );

  const handleSuggestionSelect =
    async (title) => {
      const nextSearch = title.trim();

      setSearch(nextSearch);
      setSuggestions([]);

      if (!nextSearch) return;

      try {
        setLoading(true);
        setError("");

        const results =
          await fetchMoviesByQuery(
            nextSearch
          );

        setMovies(results);
      } catch (err) {
        setError(err.message);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">
            Discover your next watch
          </p>

          <h1>
            Search, save, and explore
            movies right from the home
            page.
          </h1>

          <p className="hero-copy">
            Start typing to get instant
            suggestions, or jump into a
            curated collection below.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <strong>
              {favorites.length}
            </strong>
            <span>Favorites saved</span>
          </div>

          <div className="stat-card">
            <strong>3</strong>
            <span>
              Curated collections
            </span>
          </div>
        </div>
      </section>

      <SearchBar
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        suggestions={suggestions}
        onSuggestionSelect={
          handleSuggestionSelect
        }
        quickFilters={QUICK_FILTERS}
        onQuickFilterSelect={
          handleSuggestionSelect
        }
      />

      {loading && <Loader />}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {movies.length > 0 ? (
        <section className="results-section">
          <div className="section-heading">
            <h2>Search Results</h2>
            <p>
              {movies.length} titles
              found for "{search}"
            </p>
          </div>

          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                addToFavorites={
                  addToFavorites
                }
                isFavorite={isFavorite(
                  movie.imdbID
                )}
              />
            ))}
          </div>
        </section>
      ) : !loading && !error ? (
        <section className="discover-section">
          <div className="section-heading">
            <h2>Featured Discoveries</h2>
            <p>
              Fresh ideas to help users
              explore before they search.
            </p>
          </div>

          {featuredLoading ? (
            <Loader />
          ) : (
            FEATURED_ROWS.map(
              ({ title }) => (
                <div
                  key={title}
                  className="featured-row"
                >
                  <div className="section-heading">
                    <h3>{title}</h3>
                  </div>

                  <div className="movies-grid">
                    {(
                      featuredMovies[
                        title
                      ] || []
                    ).map((movie) => (
                      <MovieCard
                        key={
                          movie.imdbID
                        }
                        movie={movie}
                        addToFavorites={
                          addToFavorites
                        }
                        isFavorite={isFavorite(
                          movie.imdbID
                        )}
                      />
                    ))}
                  </div>
                </div>
              )
            )
          )}
        </section>
      ) : null}
    </div>
  );
}

export default Home;
