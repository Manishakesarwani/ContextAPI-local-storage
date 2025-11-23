import React, { useState } from 'react'
import { useToDoContext } from '../context/ToDoContext';

function ToDoItem(todo) {

    const [toDoMsg, setToDoMsg] = useState(todo.todo.todo);
    const [isToDoEditable, setIsToDoEditable] = useState(false);

    const {updateToDo, removeToDo, toggleComplete} = useToDoContext();

    const editToDo = ()=>{
        updateToDo(todo.todo.id, {...todo, todo:toDoMsg});
        setIsToDoEditable(false);
    }

    const toggleCompleted = ()=>{
        toggleComplete(todo.todo.id);
    }

  return (
    <div className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 my-3 text-black ${
        todo.todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
    }`}>
        <input type='checkbox' className='cursor-pointer' checked={todo.todo.completed} onChange={toggleCompleted} />
        <input type='text' 
        className={`border outline-none w-full bg-transparent rounded-lg ${
            isToDoEditable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.todo.completed ? "line-through" : "" }`}
        value={toDoMsg}
        onChange={(e)=>setToDoMsg(e.target.value)} 
        readOnly={!isToDoEditable}
        />
        <button className='inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50'
        onClick={
            ()=>{
                if(todo.todo.completed) return

                if(isToDoEditable){
                    editToDo();
                }else{
                    setIsToDoEditable((prev)=>!prev);
                }
            }
        }
        disabled={todo.todo.completed}
        >
            {isToDoEditable ? "📁" : "✏️"}
        </button>
        <button className='inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50'
         onClick={()=>removeToDo(todo.todo.id)}>
            ❌
        </button>
    </div>
  )
}

export default ToDoItem