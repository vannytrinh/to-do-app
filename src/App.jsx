import { useRef, useState } from 'react'
import { X } from "lucide-react"
import './App.css'

function App() {
  const [todoText, setTodoText] = useState('')
  const newTodoId = useRef(1)
  const [todos, setTodos] = useState([])

  return (
    <>
      <section id="todo-app"
        className="min-h-dvh flex flex-col items-center gap-6">
        <div>
          <h1 className="text-5xl font-bold my-6"> ₊˚ ✧ ━━━⊱⋆ My To Do List ⋆⊰━━━ ✧ ₊˚</h1>
        </div>

        <ul className="list bg-base-200 rounded-box min-h-50 w-150">
          {todos.map((todo) => (
            <li key={todo.id} className="list-row">

              <input 
                type="checkbox" 
                className="checkbox checkbox-xs" 
                checked={Boolean(todo.completed)}
                onChange={() => {
                  setTodos((prev) => prev.map((item) => item.id === todo.id ? {...item, completed: !item.completed} : item))
                }}
              />
              <span className={todo.completed ? "line-through opacity-50" : ""}>
                {todo.text}
              </span>

              <button
                type="button"
                className="btn btn-ghost btn-xs btn-square"
                onClick={() => { 
                  setTodos((prev) => prev.filter((item) => item.id !== todo.id))
                }}
              >
                <X className="h-4 w-4" />
              </button>


            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 w-150">
          <input 
            type="text" 
            className="input input-bordered flex-1"
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
          />

          <button
            type="button"
            className="btn btn-soft"
            onClick={() => {
              setTodos((todos) => [...todos, {id: newTodoId.current, text: todoText, completed: false}])
              setTodoText('')
              newTodoId.current += 1
            }}
          >
            Add
          </button>
        </div>
        
      </section>
    </>
  )
}

export default App
