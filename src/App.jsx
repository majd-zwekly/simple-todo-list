
import { todocontext } from './contexts/Todocontext'
import ToDoList from './component/ToDoList'
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

 export const todos = [
    { id: uuidv4(), title: "first to do", details: " this is one to do ", completes: false }
    , { id: uuidv4(), title: "second to do", details: " this is tow to do ", completes: false }
    , { id: uuidv4(), title: "third to do", details: " this is three to do ", completes: false }
]
export default function App() {
    const [tostate, settostate] = useState(todos);
  // const [tostate, settostate] = useState(todos);
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <todocontext.Provider value={{ todocon: tostate, settodocon: settostate }} >
        <ToDoList></ToDoList>
      </todocontext.Provider>
    </div>

  )
}

