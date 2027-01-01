import React from 'react';
import { useState } from 'react';

function TodoList(){
    console.log("TodoList rendered");

    const [tasks, setTasks] = useState([]);
    const [currentTask, setCurrentTask] = useState('');

    const handleInputChange = (e)=>{
        setCurrentTask(e.target.value);
    }
    const handleSubmit = (e)=>{
        e.preventDefault();

        if(!currentTask.trim()){
            alert("Please enter a task");
            return;
        }
        const id = crypto.randomUUID();
        setTasks((prev)=>[...prev, {id, name:currentTask}]);
        setCurrentTask('');
    }

    const deleteTask = (deleteId) =>{
        console.log(deleteId);
        setTasks((prev)=>prev.filter((task, _)=>task.id!==deleteId));
    }
    return(
        <>
            <form onSubmit={(e)=>handleSubmit(e)}>
                <input type="text" placeholder="Add your task" value={currentTask} onChange={(e) => handleInputChange(e)} />
                <button type="submit">Submit</button>
            </form>
        {
            !tasks.length && <p>No tasks added</p>
        }{
            
            tasks.length>0 && <ul>
                {
                    tasks.map((task, _)=>{
                        return (
                            <li key={task.id}>{task.name}
                                <button onClick={() => deleteTask(task.id)}>Delete</button>
                            </li>
                        )
                    })
                }
            </ul>
        }
        </>
    )
}

export default TodoList;