function Pokemon({ pokemon }) {
  return (
    <div>
      <h2>{pokemon.name}</h2>

      <img src={pokemon.sprites.front_default} alt={pokemon.name} />

      <p> Typ: {pokemon.types.map((item) => item.type.name).join(", ")}</p>

      <p>Vikt: {pokemon.weight}</p>
      <p>Längd: {pokemon.height}</p>
    </div>
  );
}

export default Pokemon;