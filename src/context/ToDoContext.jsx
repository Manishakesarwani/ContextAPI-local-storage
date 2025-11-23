import React from "react";
import { createContext, useContext } from "react";

export const ToDoContext = createContext({
    todos:[
        {
            id:1,
            todo:"Title Message here",
            completed: false
        },
    ],
    addToDo: (todo)=>{},
    updateToDo: (id, todo)=>{},
    removeToDo: (id)=>{},
    toggleComplete: (id)=>{}
});

export const ToDoContextProvider = ToDoContext.Provider;

export const useToDoContext = ()=>{
    return useContext(ToDoContext);
}