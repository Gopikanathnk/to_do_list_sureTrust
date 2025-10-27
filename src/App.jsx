import React, { useMemo, useState } from 'react'
import PendingList from './assets/pages/pending'
import CompletedList from './assets/pages/completed'
import './App.css'

const App = () => {
  const [taskText, setTaskText] = useState('')
  const [tasks, setTasks] = useState([])

  const pendingTasks = useMemo(() => tasks.filter(t => !t.completed), [tasks])
  const completedTasks = useMemo(() => tasks.filter(t => t.completed), [tasks])

  const generateId = () => `id_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

  const handleAdd = () => {
    const text = taskText.trim()
    if (!text) return
    const newTask = { id: generateId(), text, completed: false }
    setTasks(prev => [newTask, ...prev])
    setTaskText('')
  }

  const handleComplete = (id) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: true } : t)))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="app">
      <div className="header">
        <h1 className="title">Gopika's Todo</h1>
        <p className="subtitle">Quickly capture tasks and tick them off</p>
      </div>

      <div className="add-box">
        <input
          className="input"
          type="text"
          placeholder="Add a new task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Task text"
        />
        <button className="btn btn-add" onClick={handleAdd} aria-label="Add task">
          Add
        </button>
      </div>

      <div className="columns">
        <section className="column">
          <h2>Pending</h2>
          <PendingList items={pendingTasks} onComplete={handleComplete} />
        </section>
        <section className="column">
          <h2>Completed</h2>
          <CompletedList items={completedTasks} />
        </section>
      </div>
    </div>
  )
}

export default App
