import {
  useParams,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import Loader from "../components/Loader";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const API_KEY = "a835d9";

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
        );

        const data = await response.json();

        setMovie(data);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div className="details">

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <div>

        <h1>{movie.Title}</h1>

        <p>{movie.Year}</p>

        <p>{movie.Genre}</p>

        <p>{movie.Plot}</p>

        <p>
          ⭐ {movie.imdbRating}
        </p>

      </div>
    </div>
  );
}

export default MovieDetails;