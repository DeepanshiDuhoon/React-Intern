import React, { Component } from "react";
import "./TodoApp.css";

class TodoApp extends Component {
  state = {
    todos: [],
    taskText: "",
    priority: "Low",
    filter: "All",
    error: ""
  };

  componentDidMount() {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      this.setState({ todos: JSON.parse(savedTodos) });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.todos !== this.state.todos) {
      localStorage.setItem("todos", JSON.stringify(this.state.todos));
    }
  }

  handleChange = e => {
    this.setState({
      [e.target.name]: e.target.value,
      error: ""
    });
  };

  addTask = () => {
    const { taskText, priority, todos } = this.state;

    if (!taskText.trim()) {
      this.setState({ error: "Please enter a task" });
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      priority
    };

    this.setState({
      todos: [...todos, newTask],
      taskText: "",
      priority: "Low",
      error: ""
    });
  };

  toggleTask = id => {
    this.setState(prevState => ({
      todos: prevState.todos.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    }));
  };

  deleteTask = id => {
    this.setState(prevState => ({
      todos: prevState.todos.filter(task => task.id !== id)
    }));
  };

  getFilteredTodos = () => {
    const { todos, filter } = this.state;
    if (filter === "Active") return todos.filter(t => !t.completed);
    if (filter === "Completed") return todos.filter(t => t.completed);
    return todos;
  };

  render() {
    const { taskText, priority, filter, error } = this.state;

    return (
      <div className="todo">
        <h2>Todo App</h2>

        <div className="input-row">
          <input
            name="taskText"
            placeholder="Enter task"
            value={taskText}
            onChange={this.handleChange}
          />

          <select
            name="priority"
            value={priority}
            onChange={this.handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={this.addTask}>Add</button>
        </div>

        {/* ✅ Error message */}
        {error && <p className="error">{error}</p>}

        <div className="filters">
          {["All", "Active", "Completed"].map(btn => (
            <button
              key={btn}
              className={filter === btn ? "active" : ""}
              onClick={() => this.setState({ filter: btn })}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="task-list">
          {this.getFilteredTodos().length === 0 && (
            <p className="empty">No tasks found</p>
          )}

          {this.getFilteredTodos().map(task => (
            <div key={task.id} className="task">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => this.toggleTask(task.id)}
              />

              <span className={task.completed ? "done" : ""}>
                {task.text}
                <small className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </small>
              </span>

              <button onClick={() => this.deleteTask(task.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default TodoApp;
