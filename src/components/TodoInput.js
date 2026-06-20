import React from "react";

export default function TodoInput({
  input,
  setInput,
  priority,
  setPriority,
  due,
  setDue,
  categories,
  setCategories,
  addTodo,
  dark,
  toggleDark,
  markAllComplete,
  deleteAll,
}) {
  return (
    <div className="controls-row">
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="small-select"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          className="small-input"
        />
        <input
          type="text"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
          placeholder="categories (comma separated)"
          className="cat-input"
        />
        <button onClick={addTodo} className="add-btn">
          Add
        </button>
      </div>

      <div className="right-controls">
        <label className="dark-toggle">
          <input type="checkbox" checked={dark} onChange={toggleDark} /> Dark
        </label>
        <button
          className="small-btn"
          onClick={markAllComplete}
          title="Mark all complete"
        >
          ✓ All
        </button>
        <button
          className="small-btn danger"
          onClick={deleteAll}
          title="Delete all tasks"
        >
          ✕ All
        </button>
      </div>
    </div>
  );
}
