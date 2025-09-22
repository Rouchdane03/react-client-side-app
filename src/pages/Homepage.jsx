import { Link, NavLink } from "react-router-dom";
import Card from "../components/Card";
import { videos } from "../video-data";


const Homepage = ()=>{

    return (
         <>
            <h1>Home</h1>
            <p style={{textAlign:'center',fontSize:20}}>
                Welcome to our video streaming website! We offer a vast collection of movies and TV shows from different genres, including action, comedy, romance, and science fiction. Browse through our top picks, discover new titles, and binge-watch your favorites. Our streaming service is available across multiple platforms, including mobile devices, smart TVs, and gaming consoles. We also provide high-quality video and audio to enhance your viewing experience. Join now and start your entertainment journey with us!
            </p>
            {
                videos.map((video,index)=> <Card key={index} aData={video} />)
            }
         </>
    );
}


export default Homepage;