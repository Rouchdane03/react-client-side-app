import axios from "axios";
import { useEffect, useState } from "react";
import pokemonStyles from './Pokemon.module.css'
import { Link } from "react-router-dom";


const Pokemon = ()=>{
    const [pokemons, setPokemons] = useState([]);

    useEffect(()=>{
      const fetchData = async()=>{
        try {
          const {data} = await axios.get('https://pokeapi.co/api/v2/pokemon/?limit=10');
          setPokemons(data.results);
        } catch (error) {
          console.error(error);
        }
          
      }
      fetchData();
       
    },[])
    return pokemons?.length>0 ? (
      <div className={pokemonStyles['for-main-div']}>
        <h1>Pokemons List</h1>
        <div >
            {pokemons.map((value,index)=><Link key={index} to={`/${value.name}`}>{value.name}</Link>)}
        </div>
      </div>
     ) : (<div>Loading....</div>
     )
}


export default Pokemon;