import { createContext, useState, useEffect } from "react";
import moviesData from "../data";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movieList, setMovieList] = useState(
    JSON.parse(localStorage.getItem("movies")) || moviesData
  );

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movieList));
  }, [movieList]);

  return (
    <MovieContext.Provider value={{ movieList, setMovieList }}>
      {children}
    </MovieContext.Provider>
  );
};