import  { Component } from "react";
export default class Company extends Component {
  constructor(props) {
    super(props);
    this.state = {
      companyName: "Rikkei Academy"
    };
  }
  changeState = () => {
    this.setState({
      companyName: "RikkeiSoft"
    });
  };
  render() {
    return (
      <div>
        <h2>Company: {this.state.companyName}</h2>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}
