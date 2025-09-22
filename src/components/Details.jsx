import { useParams } from "react-router-dom";
import { videos } from "../video-data";

const Details = ()=>{

    const {param} = useParams();
    const clickedVideo = videos.find(video=>video.param ===parseInt(param));

    return (
    <>
        <h1>{clickedVideo.title}</h1>
        <p>{clickedVideo.description}</p>
        <p>{clickedVideo.genre}</p>
     </>
    );
}

export default Details; 