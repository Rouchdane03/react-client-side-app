import { useEffect, useState } from 'react';
import './Counter.css'
const Counter = ()=>{

    const [count,setCount] = useState(0);
    const [ct,setCt] = useState(0);
   

    return (
        <section className='sct'>
            
            <h1>{count}</h1> 
            <button onClick={()=>setCount(currentCount=>currentCount+1)}>+</button>
            <h1>{ct}</h1> 
            <button  
            onClick={()=>count===0? setCt(0):setCt(currentCount=>currentCount-1)}
            >-</button>
             
        </section>

    );
}

export default Counter;