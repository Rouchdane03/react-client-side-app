 import { lazy, Suspense, useContext, useEffect, useState } from 'react'
import { posts } from './tech-data.js'
import BlogIndex from './components/BlogIndex.jsx'
import recupStyles from './App.module.css'
import Counter from './components/Counter.jsx';
import CounterTwo from './components/CounterTwo.jsx';
import ToggleExo from './components/ToggleExo.jsx';
import { videos } from './video-data.js';
import Card from './components/Card.jsx';
import FilterContext from './FilterContext.js';
import FilterCard from './components/FilterCard.jsx';
import axios from 'axios';
import Pokemon from './components/Pokemon.jsx';
import StarWars from './components/StarWars.jsx';
import Homepage from './pages/Homepage.jsx';
import { NavLink, Outlet } from 'react-router-dom';

/*const Details = lazy(async()=> {
    await new Promise((res)=>setTimeout(res,2000)) //ici le promise se resolve après 2s
    return import('./components/Details.jsx')
})*/

//const Details = lazy(()=> Promise.reject("fail"));
//const LastTwo = lazy(()=> import('./components/LastTwo.jsx'));


const MyNavLink = ({toUrl,children})=>{
  return <NavLink to={toUrl} style={({isActive})=>({color: isActive ? 'red' : 'black'})}>{children}</NavLink>
}

const App = ()=> {
 // const darkMode = true;
  //const myStyles = darkMode ? {color:'white',backgroundColor:'black'} : {color:'black',backgroundColor:'white'};
   
 // const darkMode = true;
  //const myStyles = darkMode ? recupStyles['dark-mode'] : recupStyles['light-mode'];
   
  /*const [post1,post2,post3,...rest] = posts;

  const firstThreeElements = [post1,post2,post3];
  const lastTwoElements = [...rest];
  
   return ( 
    <div className={`${recupStyles.wrapper} ${myStyles}`}>
      {firstThreeElements.map(p=><BlogIndex key={p.id} aPost={p}/>)}
      
      <Suspense fallback={<div>Loading last two elements 🔄</div>}>
           {lastTwoElements.map(p=><LastTwo key={p.id} aPost={p}/>)}
      </Suspense>
    </div>
   )*/

    //return <Counter />;
   const darkMode = true;
    const theme = darkMode ? recupStyles['dark-mode'] : recupStyles['light-mode'];
    
    
    /*const [filter,setFilter] = useState("");
   

    return (
        <FilterContext.Provider value={setFilter}>
            <FilterCard/>
            <h1 className={`${recupStyles['for-h1']}`}>Showing {filter === ""? "All": filter} videos</h1>
            <div className={`${recupStyles.wrapper} ${theme}`}> 
              {
                (filter === "" || filter === "All")?
                videos.map((video,index)=> <Card key={index} aData={video} />) :
                videos.map((video,index)=> video.genre ===filter? <Card key={index} aData={video} />:null)
              }
            </div>
        </FilterContext.Provider>
    );*/

    

    return (
    <div className={`${recupStyles.wrapper}`}>
          <nav style={{textAlign:'center',fontSize:20}}>
                <MyNavLink toUrl="/">Home</MyNavLink>
                <MyNavLink toUrl="/about-us">About Us</MyNavLink>
                <MyNavLink toUrl="/contact-us">Contact Us</MyNavLink>
          </nav>
          <Outlet/>  
    </div>);
}

export default App;
