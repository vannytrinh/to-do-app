import { Fragment, useEffect, useState } from 'react'
import { X, Star, Settings } from "lucide-react"
import { FILTER_SCHEMA, applyFilters} from "./utils/filters"
import { ICONS, SettingsModal } from './components/SettingsModal'  
import './App.css'

function App() {
  const [todoText, setTodoText] = useState('')
  // Retrieve stored todo list if available
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem("todos");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return []
    }
  })
  const [filters, setFilters] = useState({
    isCompleted: true, 
    notCompleted: true,
    isFavorited: true, 
    notFavorited: true
  })
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  // Retrieve stored settings if available
  const DEFAULT_SETTINGS = {
    username: "",
    listname: "Todos",
    icon: "list"
  };
  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem("settings");
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? { ...DEFAULT_SETTINGS, ...parsed } : DEFAULT_SETTINGS
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const HeaderIcon = ICONS[settings.icon] ?? ICONS.list

  // Store todo list on change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos]);

  // Store settings on change
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
  }, [settings]);
  
  function handleCreateTask() {
    setTodos((todos) => [...todos, {
      id: crypto.randomUUID(), 
      text: todoText, 
      completed: false, 
      favorited: false,
      createdAt: Date.now()
    }])
    setTodoText('')
  }

  function handleToggleTask(TaskId) {
    setTodos((prev) => 
      prev.map((item) => {
        if (item.id !== TaskId) return item
        
        return {
          ...item, completed: !item.completed, completedAt: !item.completed ? Date.now() : null
        }
      })
    )
  }

  function handleToggleFavorite(TaskId) {
    setTodos((prev) => 
      prev.map((item) => {
        if (item.id !== TaskId) return item

        return {
          ...item, favorited: !item.favorited
        }
      })
    )
  }

  function handleDeleteTask(TaskId) {
    setTodos((prev) => prev.filter((item) => item.id !== TaskId))
  }

  function formatTimestamp(date) {
    return new Date(date).toLocaleString()
  }

  function handleToggleFilter(filterKey) {
    setFilters((prev) => ({
      ...prev, [filterKey] : !prev[filterKey]
    }))
  }

  function handleUpdateSettings(key, value) {
    setSettings((prev) => ({
      ...prev, [key] : value
    }))
  }

  return (
    <>
      {/* Header */}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-none px-4">
          <HeaderIcon />
        </div>
        <div className="flex-1">
          <p className="text-3xl font-bold px-2">
            {settings.username ? `${settings.username}'s ` : "My "} {settings.listname}
            </p>
        </div>
        <div className="flex-none">
          <button className="btn btn-square btn-ghost"
            onClick={() => setIsSettingsOpen(true)}>
            <Settings />
          </button>
        </div>
      </div>

      <section className="min-h-dvh flex flex-col items-center gap-6">
        <div className="w-1/3 min-w-80 flex flex-col gap-6 mt-8">
          {/* Filter Button */}
          <div className="flex justify-end">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-xs">Filter</div>
              <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                {FILTER_SCHEMA.map((section, index) => (

                  <Fragment key={section.sectionKey}>
                    {section.filterOptions.map((option) => (
                      <li key={option.key}> 
                          <label>
                            <input 
                              type="checkbox" 
                              className="checkbox checkbox-xs"
                              checked={Boolean(filters[option.key])}
                              onChange={() => handleToggleFilter(option.key)}
                            />
                            <span>{option.label}</span>
                          </label>
                      </li>
                    ))}

                    {index < FILTER_SCHEMA.length -1 && <div className="divider my-0"></div>}
                  </Fragment>
                ))}
              </ul>
            </div>
          </div>

          {/* Todo List Display */}
          <ul className="list bg-base-200 rounded-box min-h-48">
            {applyFilters(todos, filters).map((todo) => {

              const timestamps = [
                todo.createdAt && `Created: ${formatTimestamp(todo.createdAt)}`,
                todo.completed &&
                  todo.completedAt &&
                  `Completed: ${formatTimestamp(todo.completedAt)}`,
              ].filter(Boolean)

              return (
                <li key={todo.id} className="group list-row flex flex-col gap-1 w-full">

                  <div className="flex items-center gap-3 w-full">
                    <input 
                      type="checkbox" 
                      className="checkbox checkbox-xs" 
                      checked={Boolean(todo.completed)}
                      onChange={() => handleToggleTask(todo.id)}
                    />

                    <span className={`flex-1 min-w-0 break-words ${todo.completed ? "line-through opacity-50" : ""}`}>
                      {todo.text}
                    </span>

                    <button
                      type="button"
                      className="btn btn-ghost btn-xs btn-square ml-auto"
                      onClick={() => handleToggleFavorite(todo.id)}
                    >
                      <Star className="h-4 w-4" fill={todo.favorited ? "currentColor" : "none"} />
                    </button>

                    <button
                      type="button"
                      className="btn btn-ghost btn-xs btn-square ml-auto"
                      onClick={() => handleDeleteTask(todo.id)}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {timestamps.length > 0 && (
                    <p className="text-xs opacity-60 pl-6 hidden group-hover:block whitespace-pre-line">
                      {timestamps.join("\n")}
                    </p>
                  )}

                </li>
              )
            })}
          </ul>

          {/* Add Todo Input */}
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              className="input input-bordered flex-1"
              value={todoText}
              onChange={(e) => setTodoText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleCreateTask()
                }
              }}
            />

            <button
              type="button"
              className="btn btn-soft"
              onClick={handleCreateTask}
            >
              Add
            </button>
          </div>
        </div>

        <SettingsModal 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
        />
        
      </section>
    </>
  )
}

export default App
