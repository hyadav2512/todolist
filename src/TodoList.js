import React from 'react';
import { useState } from 'react';

function TodoList(){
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
        setTasks((prev)=>[...prev, {id, name:currentTask.trim(), status:false}]);
        setCurrentTask('');
    }

    const deleteTask = (deleteId) =>{
        setTasks((prev)=>prev.filter(task=>task.id!==deleteId));
    }

    const handleStatusChange = (id)=>{
        setTasks((prev)=>prev.map(task => task.id ===id ? {
            ...task, status:!task.status
        } : task ))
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
                                <input type = "checkbox" checked= {task.status} key = {task.id} onChange = {()=>handleStatusChange(task.id)}></input>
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