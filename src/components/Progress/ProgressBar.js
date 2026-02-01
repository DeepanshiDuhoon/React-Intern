import React, { Component } from "react";
import "./ProgressBar.css";

class ProgressBar extends Component {
  state = {
    items: [0],
    error: ""
  };

  addItem = () => {
    this.setState(prev => ({
      items: [...prev.items, 0],
      error: ""
    }));
  };

  updateItem = (index, value) => {
    let num = Number(value);

    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    if (num > 100) num = 100;

    const items = [...this.state.items];
    items[index] = num;

    this.setState({ items, error: "" });
  };

  deleteItem = index => {
    if (this.state.items.length === 1) {
      this.setState({ error: "At least one input is required" });
      return;
    }

    this.setState(prev => ({
      items: prev.items.filter((_, i) => i !== index),
      error: ""
    }));
  };

  calculateProgress = () => {
    const total = this.state.items.reduce(
      (sum, value) => sum + value,
      0
    );

    return Math.min(total, 100);
  };

  getColor = value => {
    if (value < 40) return "#ef4444";
    if (value > 70) return "#22c55e";
    return "#f59e0b";
  };

  render() {
    const progress = this.calculateProgress();
    const color = this.getColor(progress);

    return (
      <div className="progress">
        <h2>Progress Tracker</h2>

        <button className="add-btn" onClick={this.addItem}>
          + Add Input
        </button>

        {this.state.items.map((item, index) => (
          <div key={index} className="item-row">
            <input
              type="number"
              min="0"
              max="100"
              value={item}
              onChange={e =>
                this.updateItem(index, e.target.value)
              }
            />

            <button
              className="delete-btn"
              onClick={() => this.deleteItem(index)}
            >
              Delete
            </button>
          </div>
        ))}

        {this.state.error && (
          <p className="error">{this.state.error}</p>
        )}

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
              backgroundColor: color
            }}
          />
        </div>

        <p className="progress-label">
          Overall Progress: <strong>{progress}%</strong>
        </p>
      </div>
    );
  }
}

export default ProgressBar;
