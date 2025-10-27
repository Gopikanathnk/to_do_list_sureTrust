import React from 'react'
import './pending.css'

const PendingList = ({ items, onComplete }) => {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <p>No pending tasks</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {items.map((task) => (
        <li key={task.id} className="task-item pending">
          <span className="task-text">{task.text}</span>
          <button className="btn btn-tick" onClick={() => onComplete(task.id)} aria-label={`Complete ${task.text}`}>
            ✓
          </button>
        </li>
      ))}
    </ul>
  )
}

export default PendingList
