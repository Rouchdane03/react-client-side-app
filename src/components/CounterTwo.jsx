import React from 'react';
import './Counter.css'


class CounterTwo extends React.Component{
    constructor(){
        super();
        this.state ={
            count:0
        }
    }
    render(){ //render ici c'est le override du render de React.Component
        return (
        <section className='sct'>
            <button 
            onClick={()=>this
                .setState(
                    {count:this.state.count+1}
                )
            }
            >+</button>
            <h1>{this.state.count}</h1> 
            <button
            onClick={()=>this
                .setState(
                   this.state.count===0? {count:0} : {count:this.state.count-1}
                )
            }
            >-</button>
        </section>

        )
    }
}

export default CounterTwo;