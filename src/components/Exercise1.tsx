import  { Component } from "react";
export default class Exersice01 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userName: ""
    };
  }
  componentDidMount() {
    this.setState({
      userName: "Tuan Pham" 
    });
  }
  render() {
    return (
      <div>
        <h2>{this.state.userName}</h2>
      </div>
    );
  }
}
