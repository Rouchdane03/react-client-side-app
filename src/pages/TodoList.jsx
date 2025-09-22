import { nanoid } from "nanoid";
import { useState } from "react";
import useLocalStorage from "../useLocalStorage.js";

const TodoList = ()=>{

    const [task, setTask] = useState('');
   // const [tasksList, setTaskslist] = useState([]);
    const [storedTasksList, setStoredTaskslist] = useLocalStorage('todoItems',[]);

    const handleSubmit = (eventObj)=>{
        eventObj.preventDefault();
       
        if(task ===""){
            alert("task must not be blank");
            return;
        }

        //reset le input task à vide
        setTask('');
    
        //change la liste des tasks
        setStoredTaskslist(prevList=>[...prevList,{id : nanoid(), item: task}]);

    }

    return (
      <>
        <h1>To do List</h1>
        <form onSubmit={handleSubmit}>
            <section>
                <label htmlFor="task">Enter Task</label><br />
                <input type="text" id="task" name="task" placeholder="buy chocolate" 
                onChange={(e)=>setTask(e.target.value)}
                value={task}/>
            </section>
           {/* <button type="submit">Add</button>*/ } 
        </form>
        <h2>Tasks</h2>
       {storedTasksList.length ===0 ? 
        (<div>Add task Up here ⬆</div>)
        :
        (<div>
            {storedTasksList.map(value=><p key={value.id}>{value.item}</p>)}
        </div>)} 
      </>
    );
}

export default TodoList;