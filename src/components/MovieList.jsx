import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const MovieList = () => {
  const { movieList } = useContext(MovieContext);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Movie List</h2>

      {movieList.map(movie => (
        <div key={movie.id} className="card mb-2 p-2 bg-dark text-white">
          <Link to={`/movie/${movie.id}`} className="text-warning">
            {movie.title}
          </Link>

          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              color={i < movie.rating ? "gold" : "gray"}
            />
          ))}
        </div>
      ))}

      <Link to="/add" className="btn btn-warning mt-3">
        Add New Movie
      </Link>
    </div>
  );
};

export default MovieList;