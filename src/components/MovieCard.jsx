import { Link } from "react-router-dom";

function MovieCard({
  movie,
  addToFavorites,
  isFavorite = false,
}) {
  return (
    <div className="movie-card">

      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300"
        }
        alt={movie.Title}
      />

      <div className="movie-info">

        <h3>{movie.Title}</h3>

        <p>{movie.Year}</p>

        <div className="card-buttons">

          <Link to={`/movie/${movie.imdbID}`}>
            Details
          </Link>

          <button
            onClick={() =>
              addToFavorites(movie)
            }
            disabled={isFavorite}
          >
            {isFavorite
              ? "Saved"
              : "Favorite"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default MovieCard;
