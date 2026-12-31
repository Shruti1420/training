import React from 'react'
import { useState } from 'react'

function EventDemo() {
    let [btnTxt, setBtnTxt] = useState("Click Me");
    function clickMe(name){
        alert("Hello"+name);
         setBtnTxt("Clicked");
         console.log(btnTxt);
    }
  return (
    <div>
      <button onClick={()=>clickMe("Shruti")}>{btnTxt}</button> {/*if clickMe() then it will call the function without clicking */}
    </div>
  )
}

export default EventDemo
