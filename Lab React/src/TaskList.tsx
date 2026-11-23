import type { Task } from './types'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: Task['id']) => void
  onRemove: (id: Task['id']) => void
}

export default function TaskList({ tasks, onToggle, onRemove }: TaskListProps) {
  if (tasks.length === 0) {
    return <p>Todavía no hay tareas.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id)}
            />
            <span className={task.done ? 'done' : undefined}>{task.text}</span>
          </label>
          <button
            type="button"
            aria-label={`Eliminar tarea: ${task.text}`}
            onClick={() => onRemove(task.id)}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
