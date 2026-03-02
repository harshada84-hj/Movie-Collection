import { useState, useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { useNavigate } from "react-router-dom";

const AddMovie = () => {
  const { movieList, setMovieList } = useContext(MovieContext);
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    title: "",
    rating: 1,
    description: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setMovieList([...movieList, { ...movie, id: Date.now() }]);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Add New Movie</h2>

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2"
          placeholder="Title"
          onChange={e => setMovie({ ...movie, title: e.target.value })}
        />

        <input type="number" min="1" max="5"
          className="form-control mb-2"
          placeholder="Rating"
          onChange={e => setMovie({ ...movie, rating: e.target.value })}
        />

        <textarea className="form-control mb-2"
          placeholder="Description"
          onChange={e => setMovie({ ...movie, description: e.target.value })}
        />

        <button className="btn btn-warning">Add Movie</button>
      </form>
    </div>
  );
};

export default AddMovie;