import React, { Component } from "react";
import "./SearchList.css";

class SearchList extends Component {
  state = {
    query: "",
    newName: "",
    error: "",
    names: [
      "Aman Sharma",
      "Amit Verma",
      "Anjali Singh",
      "Rohit Kumar",
      "Aakash Mehta"
    ]
  };

  handleSearchChange = e => {
    this.setState({ query: e.target.value });
  };

  handleNameChange = e => {
    this.setState({ newName: e.target.value, error: "" });
  };

  handleAddName = () => {
    const { newName, names } = this.state;

    if (!newName.trim()) {
      this.setState({ error: "Name cannot be empty" });
      return;
    }

    this.setState({
      names: [...names, newName.trim()],
      newName: "",
      error: ""
    });
  };

  // ✅ DELETE NAME
  handleDeleteName = index => {
    this.setState(prev => ({
      names: prev.names.filter((_, i) => i !== index)
    }));
  };

  highlightText(text, query) {
    if (!query) return text;

    const parts = text.split(new RegExp(`(${query})`, "gi"));

    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <strong key={index} className="highlight">
          {part}
        </strong>
      ) : (
        part
      )
    );
  }

  render() {
    const { query, names, newName, error } = this.state;

    const filteredNames = names
      .map((name, index) => ({ name, index }))
      .filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );

    return (
      <div className="search">
        <h2>Live Search</h2>

        <input
          className="search-input"
          placeholder="Search name"
          value={query}
          onChange={this.handleSearchChange}
        />

        <p className="count">Matches: {filteredNames.length}</p>

        {filteredNames.length === 0 && (
          <p className="empty">No matches found</p>
        )}

        <div className="list">
          {filteredNames.map(({ name, index }) => (
            <div key={index} className="name-item">
              <span>
                {this.highlightText(name, query)}
              </span>

              <button
                className="delete-btn"
                onClick={() => this.handleDeleteName(index)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <hr />

        <h3>Add New Name</h3>

        <input
          className="add-input"
          placeholder="Enter name"
          value={newName}
          onChange={this.handleNameChange}
        />

        {error && <p className="error">{error}</p>}

        <button className="add-btn" onClick={this.handleAddName}>
          Add Name
        </button>
      </div>
    );
  }
}

export default SearchList;
