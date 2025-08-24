import  { Component, createRef } from "react";
export default class Register extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
      message: ""
    };
    this.nameRef = createRef();
  }
  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });
  };
  handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, phone } = this.state;
    if (!name || !email || !password) {
      this.setState({
        message: "Tên sinh viên, Email và Mật khẩu không được để trống"
      });
      return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const isExist = users.some((user) => user.email === email);
    if (isExist) {
      this.setState({ message: "Email đã tồn tại" });
      return;
    }
    users.push({ name, email, password, phone });
    localStorage.setItem("users", JSON.stringify(users));
    this.setState({
      name: "",
      email: "",
      password: "",
      phone: "",
      message: "Đăng ký tài khoản thành công"
    });
    if (this.nameRef.current) {
      this.nameRef.current.focus();
    }
  };

  render() {
    const { name, email, password, phone, message } = this.state;
    return (
      <div style={{ width: "400px", margin: "20px auto", border: "1px solid #ccc", marginLeft: 0 }}>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên sinh viên</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
              ref={this.nameRef}
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Số điện thoại</label>
            <input
              type="text"
              name="phone"
              value={phone}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>

        {message && <p style={{ color: "red" }}>{message}</p>}
      </div>
    );
  }
}
