import { useDispatch, useSelector } from "react-redux"
import { deleteTodo } from "../features/todo/todoSlice";
export default function Todo(){
    const dispatch=useDispatch("")
    const todos=useSelector((state)=>state.todos);
    console.log(todos);
    let handldelete=(id)=>{
       dispatch(deleteTodo(id));
    }
    return<>
    <h2>Todos</h2>
    <ul>
      {todos.map((el)=>(<li key={el.id}>{el.task} <button onClick={()=>handldelete(el.id)}>Delete</button></li>))}
    </ul>
    </>
}