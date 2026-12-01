import { X, Star } from "lucide-react"

function formatTimestamp(date) {
    return new Date(date).toLocaleString()
}

export function TodoItem({todo, onToggle, onFavorite, onDelete}) {
    const timestamps = [
        todo.createdAt && `Created: ${formatTimestamp(todo.createdAt)}`,
        todo.completed &&
            todo.completedAt &&
            `Completed: ${formatTimestamp(todo.completedAt)}`,
        ].filter(Boolean)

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
            <span className={`flex-1 min-w-0 break-words ${todo.completed ? "line-through opacity-50" : ""}`}>
                {todo.text}
            </span>

            {/* Favorite (star) */}
            <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={() => onFavorite(todo.id)}
            >
                <Star className="h-4 w-4" fill={todo.favorited ? "currentColor" : "none"} />
            </button>

            {/* Delete (X) */}
            <button
                type="button"
                className="btn btn-ghost btn-xs btn-square ml-auto"
                onClick={() => onDelete(todo.id)}
            >
                <X className="h-4 w-4" />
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