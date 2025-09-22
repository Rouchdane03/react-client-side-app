import { useState } from 'react';
import './Counter.css'

const ToggleExo = ()=>{

    const [toggle,setToggle] = useState(true);
    return (
        <section className='sct'>
            <div>
                 <input type="radio" id="male" name="gender" value="male" onClick={()=>setToggle(false)}/>
                 <label for="male">Light On ✅</label>
            </div>
            <div>
                <button disabled={toggle}>{toggle ? 'Disable':'Submit'}</button>
            </div>
             <div>
                 <input type="radio" id="female" name="gender" value="female" onClick={()=>setToggle(true)}/>
                 <label for="female">Light Off ❌</label><br/>
             </div>
            
        </section>
    );

}

export default ToggleExo;