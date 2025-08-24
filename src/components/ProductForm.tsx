import { Component } from "react";
export default class ProductForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productCode: "",
      productName: "",
      price: "",
      quantity: ""
    };
  }
  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };
  handleSubmit = (e) => {
    e.preventDefault(); 
    const product = {
      productCode: this.state.productCode,
      productName: this.state.productName,
      price: Number(this.state.price),
      quantity: Number(this.state.quantity),
    };
    console.log(product);
     this.setState({
      productCode: "",
      productName: "",
      price: "",
      quantity: ""
    });
  };
  render() {
    return (
      <div style={{ width: "300px", margin: "20px auto", border: "1px solid #ccc", marginLeft: 0}}>
        <h3>Thêm mới sản phẩm</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Mã sản phẩm</label>
            <input
              type="text"
              name="productCode"
              value={this.state.productCode}
              onChange={this.handleChange}
              placeholder=""
            />
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <input
              type="text"
              name="productName"
              value={this.state.productName}
              onChange={this.handleChange}
              placeholder=""
            />
          </div>
          <div>
            <label>Giá</label>
            <input
              type="number"
              name="price"
              value={this.state.price}
              onChange={this.handleChange}
              placeholder=""
            />
          </div>
          <div>
            <label>Số lượng</label>
            <input
              type="number"
              name="quantity"
              value={this.state.quantity}
              onChange={this.handleChange}
              placeholder=""
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}
