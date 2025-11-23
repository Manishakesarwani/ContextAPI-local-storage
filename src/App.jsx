import { useEffect, useState } from "react"
import ToDoContextProvider from "./context/index"
import {ToDoForm, ToDoItem} from "./components"

function App() {

  const[todos, setTodos] = useState([])

  const addToDo = (todo)=>{
    setTodos((prev)=>[...prev,{id: Date.now(),...todo}]);
  }

  const updateToDo = (id,todo)=>{
    setTodos((prev)=>prev.map((prevTodo)=>(prevTodo.id===id ? todo : prevTodo)));
  }

  const removeToDo = (id)=>{
    setTodos((prev)=>prev.filter((prevToDo)=>(prevToDo.id !== id)));
  }

  const toggleComplete = (id)=>{
    setTodos((prev)=>prev.map((prevToDo) => prevToDo.id===id ? {...prevToDo, completed:!prevToDo.completed} : prevToDo))
  }

  useEffect(()=>{
    const stored = localStorage.getItem("todoLS");

  try {
    if (!stored || stored === "undefined") {
      setTodos([]);
    } else {
      setTodos(JSON.parse(stored));
    }
  } catch (e) {
    console.error("Invalid JSON in localStorage", e);
    setTodos([]);
  }

    // if(todos && todos.length>0){
    //   setTodos(todos);
    // }
  },[]);

  useEffect(()=>{
    localStorage.setItem("todoLS", JSON.stringify(todos))
  },[todos]);

  return (
       <ToDoContextProvider value={{todos, addToDo, updateToDo, removeToDo, toggleComplete}}>
        <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage your Todos</h1>
          <div className="mb-4">
            {/* ToDo form goes here */}
            <ToDoForm />
          </div>
          <div>
            {/* Loop and Add ToDo item here */}
            {todos.map((todo)=>(
              <div key={todo.id}>
                <ToDoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
       </div>
       </ToDoContextProvider>
  )
}

export default App
