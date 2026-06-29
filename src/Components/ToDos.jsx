import axios from "axios";
import React, { useEffect, useState } from "react";

const ToDos = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/todos?_limit=15"
      );
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // FILTER LOGIC
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <div className="todos-page">
      <h1 className="page-title">📝 My ToDo List</h1>

      {/* FILTER BUTTONS */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* TODOS LIST */}
      <div className="todos-container">
        {filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className={`todo-card ${todo.completed ? "completed" : "pending"}`}
          >
            <div className="todo-left">
              <h3>{todo.title}</h3>
            </div>

            <div className="todo-right">
              <span
                className={
                  todo.completed
                    ? "status completed-status"
                    : "status pending-status"
                }
              >
                {todo.completed ? "✅ Completed" : "⏳ Pending"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToDos;