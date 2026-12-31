
import React, { useState } from 'react';
import { useEffect } from 'react';

function StateDemo() {
  //let counter=0;
   const [counter, setCounter] = useState(0);
   const [msg, setMessage] = useState("Hello React");
   useEffect(() =>{
    document.title=`Counter State Changed`;
   },[counter]);
   useEffect(() =>{
     document.title=`Message State Changed`;
   },[msg]);

  function incrCounter() {
    // counter++;
    setCounter(counter + 1);
    //document.title=`Counter State Changed`;
    //console.log("Increment Counter="+counter);
   }

  function changeMessage() {
     //setMessage("Message Change By Button Clicked");
     setMessage("Message Change"+counter);
     //document.title=`Message State Changed`;
   }

   function descCounter() {
    // counter--;
    setCounter(counter - 1);
   // console.log("Decrement Counter="+counter);
  }

  return (
    <div>
       <h1>{msg}</h1> 
      <h1>Counter={counter}</h1>
      <button onClick={() => incrCounter()}>Count++</button>
      <button onClick={() => descCounter()}>Count--</button>
      <button onClick={changeMessage}>Change Message</button> 
    </div>
  );
}

export default StateDemo;
