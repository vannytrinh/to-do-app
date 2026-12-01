import { useState } from 'react'
import { Trash, Star, Pencil, SavePen } from "lucide-react"

function formatTimestamp(date) {
    return new Date(date).toLocaleString()
}

export function TodoItem({todo, onEdit, onToggle, onFavorite, onDelete}) {
    const [isEditing, setisEditing] = useState(false)
    const [draftText, setDraftTask] = useState(todo.text)

    const timestamps = [
        todo.createdAt && `Created: ${formatTimestamp(todo.createdAt)}`,
        todo.editedAt && `Edited: ${formatTimestamp(todo.editedAt)}`,
        todo.completed &&
            todo.completedAt &&
            `Completed: ${formatTimestamp(todo.completedAt)}`,
        ].filter(Boolean)

    function handleStartEdit() {
        setDraftTask(todo.text)
    }

    return (
        <li key={todo.id} className="group list-row flex flex-col gap-1 w-full">
            {/* Checkbox */}
            <div className="flex items-center gap-3 w-full">
            <input 
                type="checkbox" 
                className="checkbox checkbox-xs" 
                checked={Boolean(todo.completed)}
                onChange={() => onToggle(todo.id)}
            />

            {/* Task */}
            {isEditing
            ? (
               <input 
                    type="text" 
                    className="input" 
                    value={draftText}
                    onChange={(e) => setDraftTask(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            onEdit(todo.id, draftText)
                            setisEditing((prev) => !prev)
                        }
                    }}
                /> 
            )
            : (
                <span className={`flex-1 min-w-0 break-words ${todo.completed ? "line-through opacity-50" : ""}`}>
                    {todo.text}
                </span>
            )
            }      

            {/* Favorite (star) */}
            <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={() => onFavorite(todo.id)}
            >
                <Star className="h-4 w-4" fill={todo.favorited ? "currentColor" : "none"} />
            </button>

            {/* Edit */}
            <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={ () => {
                    isEditing 
                    ? onEdit(todo.id, draftText)
                    : handleStartEdit()

                    setisEditing((prev) => !prev)
                }}
            >
                { isEditing ? <SavePen className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
            </button>

            {/* Delete (X) */}
            <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={() => onDelete(todo.id)}
            >
                <Trash className="h-4 w-4" />
            </button>
            </div>

            {/* Timestamps */}
            {timestamps.length > 0 && (
            <p className="text-xs opacity-60 pl-6 hidden group-hover:block whitespace-pre-line">
                {timestamps.join("\n")}
            </p>
            )}

        </li>
    )
}