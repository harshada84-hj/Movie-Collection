import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { FaStar } from "react-icons/fa";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movieList } = useContext(MovieContext);

  const movie = movieList.find(m => m.id === Number(id));

  return (
    <div className="container mt-4 bg-dark text-white p-4">
      <h2 className="text-warning">{movie.title}</h2>
      <p>{movie.description}</p>

      {[...Array(5)].map((_, i) => (
        <FaStar key={i} color={i < movie.rating ? "gold" : "gray"} />
      ))}

      <br />
      <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
};

export default MovieDetails;