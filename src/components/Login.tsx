import  { Component } from "react";
export default class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
      error: "",
    };
  }
  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };
  handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = this.state;
    if (!email || !password) {
      this.setState({
        error: "Email và Mật khẩu không được để trống",
        message: "",
      });
      return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      this.setState({
        message: "Đăng nhập thành công",
        error: "",
      });
    } else {
      this.setState({
        message: "",
        error: "Đăng nhập thất bại",
      });
    }
  };
  render() {
    const { email, password, message, error } = this.state;
    return (
      <div style={{ marginTop: "30px" }}>
        <h2>Đăng nhập tài khoản</h2>
        <form
          onSubmit={this.handleSubmit}
          style={{ maxWidth: "400px", marginLeft: 0}}
        >
          <div style={{ marginBottom: "10px" }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
              className="form-control"
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            Đăng nhập
          </button>
        </form>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
      </div>
    );
  }
}
