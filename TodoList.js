import React from 'react';

function TodoList({ todos, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty-message">No todos yet. Add one to get started.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span>{todo.text}</span>
          <button onClick={() => onDelete(todo.id)} className="delete-button">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
