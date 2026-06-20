import React from "react";

export default function TodoItem({
  todo,
  onDragStart,
  onDragOver,
  onDrop,
  toggleTodo,
  updateTodo,
  deleteTodo,
}) {
  return (
    <li
      key={todo.id}
      draggable
      onDragStart={(e) => onDragStart(e, todo.id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, todo.id)}
      className={`todo-item ${todo.completed ? "completed" : ""}`}
    >
      <div className="drag-handle">☰</div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="todo-checkbox"
      />

      <div className="todo-main">
        <input
          className="todo-edit"
          value={todo.text}
          onChange={(e) => updateTodo(todo.id, { text: e.target.value })}
        />
        <div className="meta">
          <span className={`badge priority ${todo.priority.toLowerCase()}`}>
            {todo.priority}
          </span>
          {todo.due && (
            <span className="badge due">
              Due: {new Date(todo.due).toLocaleDateString()}
            </span>
          )}
          {todo.categories &&
            todo.categories.map((c) => (
              <span key={c} className="badge cat">
                {c}
              </span>
            ))}
        </div>
      </div>

      <div className="right-actions">
        <label className="small-label">
          <input
            type="checkbox"
            checked={!!todo.reminder}
            onChange={(e) =>
              updateTodo(todo.id, {
                reminder: e.target.checked,
                _notified: false,
              })
            }
          />
          Remind
        </label>
        <select
          value={todo.priority}
          onChange={(e) => updateTodo(todo.id, { priority: e.target.value })}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </li>
  );
}
