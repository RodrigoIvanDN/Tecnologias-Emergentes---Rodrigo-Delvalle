import TaskInput from './TaskInput'
import TaskList from './TaskList'
import useLocalStorage from './useLocalStorage'
import type { Task } from './types'
import './styles.css'

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('lab10-tasks', [])
  const pending = tasks.filter(task => !task.done).length

  function addTask(text: string) {
    const task: Task = { id: crypto.randomUUID(), text, done: false }
    setTasks(current => [task, ...current])
  }

  function toggleTask(id: Task['id']) {
    setTasks(current =>
      current.map(task => task.id === id ? { ...task, done: !task.done } : task)
    )
  }

  function removeTask(id: Task['id']) {
    setTasks(current => current.filter(task => task.id !== id))
  }

  return (
    <main className="todo">
      <h1>Lista de tareas</h1>
      <TaskInput onAdd={addTask} />
      <p aria-live="polite">
        {pending} {pending === 1 ? 'tarea pendiente' : 'tareas pendientes'}
      </p>
      <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
    </main>
  )
}
