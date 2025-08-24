import  { Component } from "react";
export default class Slogan extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm"
    };
  }
  changeState = () => {
    this.setState({
      slogan: "Học code sẽ thành công. Cố lên!!!"
    });
  };
  shouldComponentUpdate(nextProps, nextState) {
    return false; 
  }
  render() {
    return (
      <div>
        <h2>Slogan: "{this.state.slogan}"</h2>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}
