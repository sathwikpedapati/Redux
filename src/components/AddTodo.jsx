import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddTodo(){
    const[task,setTask]=useState("")
    const dispatch=useDispatch();
    const handleSubmit=(event)=>{
        event.preventDefault();
        setTask("");
        dispatch(addTodo(task));
    }
    return<>
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Add Task"  value={task} onChange={(e)=>(setTask(e.target.value))}>  
        </input>
        <button>
            Add
        </button>
    </form>
    </>
}