import React, { useState,useEffect } from 'react'
import PokemonCard from './PokemonCard'

export default function Pickashu() {

    const [pokemon,setPokemon]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState(null)
    const [search,setSearch]=useState("")


    const API="https://pokeapi.co/api/v2/pokemon?limit=24"

    const pick=async()=>{
        try{
        const res=await fetch(API)
        const data=await res.json();
        // console.log(data)

        const detaildata=data.results.map(async(cur)=>{
            const res=await fetch(cur.url)
            const data=await res.json()
            return data
        })

        console.log(detaildata)

        const detailedresponse=await Promise.all(detaildata)
        // console.log(detailedresponse)
        setPokemon(detailedresponse)
        setLoading(false)

        }catch(error){
            console.log(error)
            setLoading(false)
            setError(error)
        }
    }

    useEffect(()=>{
        pick()
    },[])

    const searchData=pokemon.filter((cur)=>cur.name.toLowerCase().includes(search.toLowerCase()))
    
  if(loading){
    return<div>
        <h1>Loading...</h1>
    </div>
  }
  if(error){
    return <div>
        <h1>{error.message}</h1>
    </div>
  }

  return (
    <div>
      <h1>Pickashu Card</h1>
      <input type="text" id='search' placeholder='search...' value={search} onChange={(e)=>setSearch(e.target.value)} />
      <p>{search}</p>
      <div>
        <ul className='card'>
            {
                searchData.map((cur)=>{
                    return <PokemonCard key={cur.id} pokemondata={cur}/>
                })
            }
        </ul>
      </div>
    </div>
  )
}
