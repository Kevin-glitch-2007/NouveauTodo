import { useState } from 'react'

function TodoItem({ todo, onToggle, onUpdateText, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleDoubleClick = () => {
    setIsEditing(true)
  }

  const handleSave = async () => {
    if (editText.trim() && editText !== todo.text) {
      await onUpdateText(todo._id, editText)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    }
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div className="steps">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, todo.completed)}
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{
              background: '#333',
              color: 'white',
              border: '1px solid #3b82f6',
              borderRadius: '4px',
              padding: '4px 8px',
              flex: 1
            }}
          />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: todo.completed ? 0.5 : 1,
              cursor: 'pointer',
              flex: 1
            }}
            onDoubleClick={handleDoubleClick}
          >
            {todo.text}
          </span>
        )}

        <button
          onClick={() => onDelete(todo._id)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
            fontSize: '16px',
            marginLeft: '8px'
          }}
        >
          ✕
        </button>
      </label>
    </div>
  )
}

export default TodoItem  // ← CECI EST TRÈS IMPORTANT !