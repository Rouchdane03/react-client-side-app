import { Link } from 'react-router-dom';
import './Card.css'

const Card = ({aData})=>{

    const handleClick = ()=>{
        alert("Data with title "+aData.title+" is loading")
    }

    return aData.keywords ? (
        <div className='box'> 
            <h1 className='title'>{aData.title}</h1>
            <p className='desc'>{aData.description}</p>
            <p style={{color:'#a8b2d1'}}>{aData.keywords.map(keyword=> keyword + " ")}</p>
            <button className='b' onClick={handleClick} >View</button>
        </div>
    ) : (
        <div className='box'> 
            <h1 className='title'>{aData.title}</h1>
            <p className='desc'>{aData.description}</p>
           {/*
           <p style={{color:'#a8b2d1'}}>{aData.genre}</p>
            <button className='b' onClick={handleClick}>View</button>
            */} 
            <Link to={`/${aData.id}`}>View</Link>
           
        </div>
    );
}

export default Card;