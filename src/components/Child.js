
import React from "react";

function Child(props) {
  return (
    <div>
      <button onClick={() => props.myFn("Shruti")}>
        Change Name
      </button>

      <button onClick={() => props.myCount(props.count + 1)}>
        Counter++
      </button>
    </div>
  );
}

export default Child;
