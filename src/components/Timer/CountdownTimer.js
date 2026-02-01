import React, { Component } from "react";
import "./CountdownTimer.css";

class CountdownTimer extends Component {
  state = {
    inputTime: 10,
    remainingTime: 10,
    status: "Idle", // Idle | Running | Paused | Completed
    error: ""
  };

  timer = null;

  componentDidMount() {
    const saved = JSON.parse(localStorage.getItem("timerData"));

    if (saved && saved.status === "Running") {
      this.setState(
        {
          inputTime: saved.inputTime,
          remainingTime: saved.remainingTime,
          status: "Running"
        },
        this.startTimer
      );
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  startTimer = () => {
    const { remainingTime } = this.state;

    if (remainingTime <= 0) {
      this.setState({ error: "Please enter a valid time" });
      return;
    }

    if (this.timer) return;

    this.setState({ status: "Running", error: "" });

    this.timer = setInterval(() => {
      this.setState(prev => {
        if (prev.remainingTime <= 0.01) {
          clearInterval(this.timer);
          this.timer = null;
          localStorage.removeItem("timerData");

          return {
            remainingTime: 0,
            status: "Completed"
          };
        }

        const updated = +(prev.remainingTime - 0.01).toFixed(2);

        localStorage.setItem(
          "timerData",
          JSON.stringify({
            inputTime: this.state.inputTime,
            remainingTime: updated,
            status: "Running"
          })
        );

        return { remainingTime: updated };
      });
    }, 10);
  };

  pauseTimer = () => {
    clearInterval(this.timer);
    this.timer = null;
    this.setState({ status: "Paused" });
  };

  resumeTimer = () => {
    if (this.state.status === "Paused") {
      this.startTimer();
    }
  };

  resetTimer = () => {
    clearInterval(this.timer);
    this.timer = null;
    localStorage.removeItem("timerData");

    this.setState(prev => ({
      remainingTime: prev.inputTime,
      status: "Idle",
      error: ""
    }));
  };

  handleInputChange = e => {
    let value = Number(e.target.value);

    if (value < 0) value = 0;

    this.setState({
      inputTime: value,
      remainingTime: value,
      error: ""
    });
  };

  render() {
    const { inputTime, remainingTime, status, error } = this.state;

    return (
      <div className="timer">
        <h2>Countdown Timer</h2>

        <input
          type="number"
          min="0"
          value={inputTime}
          disabled={status === "Running"}
          onChange={this.handleInputChange}
        />

        {error && <p className="error">{error}</p>}

        <p className="time">{remainingTime.toFixed(2)} sec</p>

        <p className="status">
          Status: <strong>{status}</strong>
        </p>

        <div className="buttons">
          {status === "Idle" && (
            <button className="primary" onClick={this.startTimer}>
              Start
            </button>
          )}

          {status === "Running" && (
            <button className="warning" onClick={this.pauseTimer}>
              Pause
            </button>
          )}

          {status === "Paused" && (
            <button className="primary" onClick={this.resumeTimer}>
              Resume
            </button>
          )}

          {status !== "Running" && (
            <button className="secondary" onClick={this.resetTimer}>
              Reset
            </button>
          )}
        </div>

        {status === "Completed" && (
          <p className="done">Time’s up ⏰</p>
        )}
      </div>
    );
  }
}

export default CountdownTimer;
