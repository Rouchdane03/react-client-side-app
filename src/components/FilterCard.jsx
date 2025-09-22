import { useContext, useState } from "react";
import FilterContext from "../FilterContext";
import './FilterCard.css'



const FilterCard = ()=>{
   const genres = ["All","Crime","Thriller","Aventure","Documentaire","Mystère"];
   const changeFilter = useContext(FilterContext); //ici c'est la fonction qui change l'etat du filtre que j'ai passé comme value dans le data du Provider
    return ( 
           <div className="this-div">
            {genres.map((genre,index)=> 
            <button key={index} onClick={()=>changeFilter(genre)} className="b">{genre}</button>
            )}
           </div>
    )
}


export default FilterCard;