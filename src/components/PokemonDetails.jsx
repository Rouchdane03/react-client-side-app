import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";




const PokemonDetails = ()=>{
   const {name} = useParams();

   const [pokemon, setPokemon] = useState(null);//ou soit {}

    useEffect(()=>{
        const getPokemon = async()=>{
        try {
          const {data} = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
          setPokemon(data);
        } catch (error) {
          console.error(error);
        }
          
      }
      getPokemon();
    },[])

    return pokemon?(
    <>
        <h1>{pokemon.name}</h1>
        <p>height: {pokemon.height}</p>
        <p>weight: {pokemon.weight}</p>
     </>
    ):(<div>Loading pokemon 🔄</div>);
}


export default PokemonDetails;