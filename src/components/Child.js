
import React from "react";
import "./Child.css";

function Child(props) {
  return (
    <div className="ch"> Child
      {/* <h2>{props.name}</h2> */}
      <h2>Child Component</h2>
      <button onClick={() => props.myFn("Shruti")}>Send Name to Parent</button>

      <button onClick={() => props.myCount(props.count + 1)}>Counter++</button>

      <button onClick={() => props.myCount(props.count - 1)}>Counter--</button>
    </div>
  );
}

export default Child;
