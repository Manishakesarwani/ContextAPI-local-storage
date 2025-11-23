import React, { useState } from 'react'
import { useToDoContext } from '../context/ToDoContext';

function ToDoForm() {
    const [todo, setTodo] = useState("");
    const {addToDo} = useToDoContext();

    const add=(e)=>{
        e.preventDefault();
        if(!e) return
        addToDo({todo,completed:false});
        setTodo("");
    }

  return (
    <form onSubmit={add} className='flex'>
        <input value={todo} onChange={(e)=>setTodo(e.target.value)} type='text' placeholder='Write To do...' className='w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5' />
        <button type='submit' className='rounded-r-lg px-3 py-1 bg-green-300 text-white shrink-0'>Add</button>
    </form>
  )
}

export default ToDoForm