import { useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [query, setQuery] = useState("");

  // Fetch single Pokémon by name
  const fetchPokemon = async (name) => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
      );
      if (!res.ok) {
        setPokemon(null);
        return;
      }
      const data = await res.json();
      setPokemon(data);
    } catch (error) {
      console.error("Error fetching Pokémon:", error);
      setPokemon(null);
    }
  };

  // Handle input change
  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() !== "") {
      fetchPokemon(value);
    } else {
      setPokemon(null);
    }
  };

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={query}
        onChange={handleSearch}
      />

      {pokemon ? (
        <div className="pokemon-card">
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <h3>{pokemon.name.toUpperCase()}</h3>
          <p>
            <b>Type:</b> {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
          <p>
            <b>Height:</b> {pokemon.height}
          </p>
          <p>
            <b>Weight:</b> {pokemon.weight}
          </p>
        </div>
      ) : query !== "" ? (
        <p className="not-found">No Pokémon found</p>
      ) : null}
    </div>
  );
}

export default App;
