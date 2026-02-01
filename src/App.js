import React, { Component } from "react";
import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Form/UserForm";
import ProgressBar from "./components/Progress/ProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";

class App extends Component {
  render() {
    return (
      <div className="app">
        <h1>React Intern Assignment</h1>

        <TodoApp />
        <hr />

        <UserForm />
        <hr />

        <ProgressBar />
        <hr />

        <CountdownTimer />
        <hr />

        <SearchList />
      </div>
    );
  }
}

export default App;
