import React from 'react'
import './completed.css'

const CompletedList = ({ items }) => {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <p>No completed tasks yet</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {items.map((task) => (
        <li key={task.id} className="task-item completed">
          <span className="task-text">{task.text}</span>
        </li>
      ))}
    </ul>
  )
}

export default CompletedList
