import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import { fetchMovies } from "./services/api";
import "./App.css";

function App() {
  const [search, setSearch] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getMovies = async () => {
      setLoading(true);
      const data = await fetchMovies(search);

      if (data && data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }

      setLoading(false);
    };

    getMovies();
  }, [search]);

  return (
    <div className="app">
      <Navbar />
      <SearchBar search={search} setSearch={setSearch} />

      {loading ? (
        <h2 className="status-text">Loading...</h2>
      ) : (
        <MovieList movies={movies} />
      )}
    </div>
  );
}

export default App;