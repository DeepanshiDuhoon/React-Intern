import React, { Component } from "react";
import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Form/UserForm";
import ProgressBar from "./components/Progress/ProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";
import Navbar from "./components/Navbar/Navbar";

class App extends Component {
  state = {
    activePage: "Search"
  };

  renderPage = () => {
    switch (this.state.activePage) {
      case "Todo":
        return <TodoApp />;
      case "UserForm":
        return <UserForm />;
      case "Progress":
        return <ProgressBar />;
      case "Timer":
        return <CountdownTimer />;
      case "Search":
        return <SearchList />;
      default:
        return <SearchList />;
    }
  };

  render() {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #0f172a, #020617)"
        }}
      >
        <Navbar
          activePage={this.state.activePage}
          changePage={page => this.setState({ activePage: page })}
        />

        {/* CENTER CONTENT */}
        <div
          style={{
            minHeight: "calc(100vh - 70px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          {this.renderPage()}
        </div>
      </div>
    );
  }
}

export default App;
