import { useEffect, useState } from "react";
import Pokemon from "./Pokemon";

function PokemonApplication() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((res) => res.json())
      .then((data) => setPokemonList(data.results));
  }, []);

  function choosePokemon(event) {
    const pokemonUrl = event.target.value;

    if (pokemonUrl === "") {
      setSelectedPokemon(null);
      return;
    }

    fetch(pokemonUrl)
      .then((response) => response.json())
      .then((data) => setSelectedPokemon(data));
  }

  return (
    <div>
      <h1>MY POKEMONS</h1>

      <select onChange={choosePokemon}>
       <option value=""> Chose a Pokemon</option>

        {pokemonList.map((pokemon) => (
          <option key={pokemon.name} value={pokemon.url}>
            {pokemon.name}
          </option>
        ))}
      </select>

      {selectedPokemon && <Pokemon pokemon={selectedPokemon} />}
    </div>
  );
}
export default PokemonApplication;