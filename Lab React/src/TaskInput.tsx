import { useState } from 'react'
import type { FormEvent } from 'react'

interface TaskInputProps {
  onAdd: (text: string) => void
}

export default function TaskInput({ onAdd }: TaskInputProps) {
  const [input, setInput] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    onAdd(text)
    setInput('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-task">Nueva tarea</label>
      <div className="task-input">
        <input
          id="new-task"
          type="text"
          value={input}
          onChange={event => setInput(event.target.value)}
        />
        <button type="submit" disabled={!input.trim()}>Agregar</button>
      </div>
    </form>
  )
}
