
import { todocontext } from './contexts/Todocontext'
import ToDoList from './component/ToDoList'
import WithLoading from './component/WithLoading'
import { v4 as uuidv4 } from 'uuid';
import { useState, useEffect } from 'react';

export const todos = [
  { id: uuidv4(), title: "first to do", details: " this is one to do ddd ", completes: false }
  , { id: uuidv4(), title: "second to do", details: " this is tow to do ", completes: false }
  , { id: uuidv4(), title: "third to do", details: " this is three to do ", completes: false }
]

const TodoListWithLoading = WithLoading(ToDoList);

export default function App() {
  const [tostate, settostate] = useState(todos);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <todocontext.Provider value={{ todocon: tostate, settodocon: settostate }} >
        <TodoListWithLoading isLoading={isLoading} />
      </todocontext.Provider>
    </div>
  )
}

