import React, { Component } from "react";
import "./UserForm.css";

class UserForm extends Component {
  state = {
    name: "",
    email: "",
    id: "",
    password: "",
    showPassword: false,
    errors: {},
    users: [] // 👈 added users list
  };

  validate = () => {
    const errors = {};
    if (!this.state.name) errors.name = "Name required";
    if (!this.state.email || !this.state.email.includes("@"))
      errors.email = "Valid email required";
    if (!this.state.id) errors.id = "ID required";
    if (!this.state.password) errors.password = "Password required";
    return errors;
  };

  handleSubmit = e => {
    e.preventDefault();

    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const newUser = {
      id: Date.now(),
      name: this.state.name,
      email: this.state.email,
      userId: this.state.id
    };

    this.setState(prevState => ({
      users: [...prevState.users, newUser],
      name: "",
      email: "",
      id: "",
      password: "",
      errors: {}
    }));
  };

  deleteUser = id => {
    this.setState({
      users: this.state.users.filter(user => user.id !== id)
    });
  };

  render() {
    return (
      <div className="form">
        <h2>User Form</h2>

        <form onSubmit={this.handleSubmit}>
          <input
            placeholder="Name"
            value={this.state.name}
            onChange={e => this.setState({ name: e.target.value })}
          />
          <span>{this.state.errors.name}</span>

          <input
            placeholder="Email"
            value={this.state.email}
            onChange={e => this.setState({ email: e.target.value })}
          />
          <span>{this.state.errors.email}</span>

          <input
            placeholder="User ID"
            value={this.state.id}
            onChange={e => this.setState({ id: e.target.value })}
          />
          <span>{this.state.errors.id}</span>

          <div className="password-row">
            <input
              type={this.state.showPassword ? "text" : "password"}
              placeholder="Password"
              value={this.state.password}
              onChange={e => this.setState({ password: e.target.value })}
            />
            <button
              type="button"
              onClick={() =>
                this.setState({ showPassword: !this.state.showPassword })
              }
            >
              {this.state.showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <span>{this.state.errors.password}</span>

          <button type="submit">Add User</button>
        </form>

        {/* 👇 Added Users List */}
        {this.state.users.length > 0 && (
          <div className="user-list">
            <h3>Added Users</h3>

            {this.state.users.map(user => (
              <div key={user.id} className="user-item">
                <div>
                  <strong>{user.name}</strong>
                  <p>{user.email}</p>
                  <small>ID: {user.userId}</small>
                </div>

                <button onClick={() => this.deleteUser(user.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default UserForm;
