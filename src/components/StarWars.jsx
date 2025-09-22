import axios from "axios";
import { useEffect, useState } from "react";


const StarWars = ()=>{
    const [starWarsPeople, setStarWarsPeople] = useState([]);

    useEffect(()=>{
      const fetchData = async()=>{
        try {
          const {data} = await axios.get('https://swapi.dev/api/people/');
          setStarWarsPeople(data.results);
        } catch (error) {
          console.error(error);
        }
          
      }
      fetchData();
       
    },[]);

    return starWarsPeople?.length>0 ? (
      <>
        <h1>Star Wars List</h1>
        {starWarsPeople?.map((value,index)=>
        (<article key={index}>
            <h2>{value.name}</h2>
            <p> gender: {value.gender}</p>
            <p>birth year: {value["birth_year"]}</p>
            <p>eye color: {value["eye_color"]}</p>
        </article>)
        )}
      </>
     ) : (<div>Loading....</div>);
}


export default StarWars;