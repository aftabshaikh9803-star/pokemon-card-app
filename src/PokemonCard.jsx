import React from 'react'

export default function PokemonCard({pokemondata}) {
  return (
    <li className='pokemon_card'>
      <p>name: {pokemondata.name}</p>
      <p>Height: {pokemondata.height}</p>
      <img src={pokemondata.sprites.other.dream_world.front_default} alt={pokemondata.name}/>
      <div>
        <p>
          {pokemondata.types.map((curtype)=>curtype.type.name).join(", ")}
        </p>
        <p>{pokemondata.base_experience}</p>
        <p>height: {pokemondata.height}</p>
        <p>weight: {pokemondata.weight}</p>
        <p>stats: {pokemondata.stats[0].base_stat}</p>
      </div>
    </li>
  )
}
