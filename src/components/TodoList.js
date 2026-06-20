import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({
  items,
  onDragStart,
  onDragOver,
  onDrop,
  toggleTodo,
  updateTodo,
  deleteTodo,
}) {
  if (!items.length)
    return (
      <ul className="todo-list">
        <li className="empty-message">No todos match.</li>
      </ul>
    );
  return (
    <ul className="todo-list">
      {items.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}
