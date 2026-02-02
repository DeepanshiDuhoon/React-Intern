import React, { Component } from "react";
import "./Navbar.css";

class Navbar extends Component {
  render() {
    const { activePage, changePage } = this.props;

    return (
      <div className="navbar">
        <h2 className="logo">React Dashboard</h2>

        <div className="nav-buttons">
          <button
            className={activePage === "Todo" ? "active" : ""}
            onClick={() => changePage("Todo")}
          >
            Todo
          </button>

          <button
            className={activePage === "UserForm" ? "active" : ""}
            onClick={() => changePage("UserForm")}
          >
            User
          </button>

          <button
            className={activePage === "Progress" ? "active" : ""}
            onClick={() => changePage("Progress")}
          >
            Progress
          </button>

          <button
            className={activePage === "Timer" ? "active" : ""}
            onClick={() => changePage("Timer")}
          >
            Timer
          </button>

          <button
            className={activePage === "Search" ? "active" : ""}
            onClick={() => changePage("Search")}
          >
            Search
          </button>
        </div>
      </div>
    );
  }
}

export default Navbar;
