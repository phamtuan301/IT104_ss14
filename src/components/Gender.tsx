import React, { Component } from "react";

export default class Gender extends Component {
  constructor(props) {
    super(props);
    this.state = {
      gender: "" 
    };
  }
  handleChange = (e) => {
    this.setState({
      gender: e.target.value
    });
  };
  handleSubmit = (e) => {
    e.preventDefault();
  };
  render() {
    return (
      <div style={{ margin: "20px" }}>
        <form onSubmit={this.handleSubmit}>
          <h3>Giới tính:</h3>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={this.state.gender === "Nam"}
              onChange={this.handleChange}
            />
            Nam
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={this.state.gender === "Nữ"}
              onChange={this.handleChange}
            />
            Nữ
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={this.state.gender === "Khác"}
              onChange={this.handleChange}
            />
            Khác
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>
        {this.state.gender && <h4>Giới tính: {this.state.gender}</h4>}
      </div>
    );
  }
}
