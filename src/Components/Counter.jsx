import React from "react";
import attack from "../images/attack.png";
import defence from "../images/defend.png";

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
        count: 0, 
        lastPlay:"", 
        gameStatus:""
    };
    this.handleAttack = this.handleAttack.bind(this);
    this.handleDefence = this.handleDefence.bind(this);
  }

  handleRandomPlay = () => {
    const playMode = Math.round(Math.random());
    if (playMode === 0) {
      this.handleAttack();
    } else {
      this.handleDefence();
    }
  };

  handleAttack = () => {
    this.setState((prev) => {
      const newCount = prev.count + Math.round(Math.random() * 10);
      return { 
        count: newCount, 
        lastPlay: "Attack",
        gameStatus: newCount >= 10 ? "You Won!" : prev.gameStatus
    };
    });
  };

  handleDefence = () => {
    this.setState((prev) => {
      let newcount = prev.count - Math.round(Math.random() * 10);
      return { 
        count: newcount, 
        lastPlay: "Defence",
        gameStatus: newcount < -10 ? "You Lost!" : prev.gameStatus
    };
    });
  };

  handleReset = () => {
    this.setState({ 
        count: 0,
        lastPlay: "",
        gameStatus: ""    
        });
  }

  render() {
    return (
      <div className="row text-white text-center">
        <h1>Counter: {this.state.count} </h1>
        <p>You win at +10 and lose at -10 points!</p>
        <p>Last Play: {this.state.lastPlay} </p>
        <h3>Game Status : {this.state.gameStatus}</h3>
        <div className="d-flex justify-content-center gap-4 my-3">
          <img
            src={attack}
            onClick={this.handleAttack}
            alt="attack"
            className="p-4 rounded"
            style={{
              height: "80%",
              cursor: "pointer",
              border: "1px solid green",
            }}
          />

          <img
            src={defence}
            onClick={this.handleDefence}
            alt="defence"
            className="p-4 rounded"
            style={{
              height: "80%",
              cursor: "pointer",
              border: "1px solid red",
            }}
          />
        </div>
        <div className="col-12 col-md-4 offset-md-4">
          <button
            className="btn btn-secondary w-100 mt-2"
            onClick={this.handleRandomPlay}
          >
            Random Play
          </button>
          <br />
          <button 
          className="btn btn-warning w-100 mt-2"
          onClick={this.handleReset}
          >
            Reset
            </button>
        </div>
      </div>
    );
  }
}
export default Counter;
