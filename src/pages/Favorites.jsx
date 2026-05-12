import { useEffect, useState } from "react";

import MovieCard from "../components/MovieCard";

function Favorites() {
  const [favorites, setFavorites] =
    useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(saved);
  }, []);

  return (
    <div className="container">

      <h1 className="favorites-title">
        Favorite Movies
      </h1>

      <div className="movies-grid">

        {favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            addToFavorites={() => {}}
            isFavorite
          />
        ))}

      </div>

    </div>
  );
}

export default Favorites;
