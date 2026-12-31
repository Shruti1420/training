import React from 'react'
import { useState } from 'react'

function Timer() {
    const[seconds,setSeconds] = useState(0);
    const timerRef=useRef(null);
    const startTimer=()=>{
        if(timerRef.current!==null) return;
    }
  return (
    <div>
        Timer={}
      <button>Start Timer</button>
        <button>Stop Timer</button>
    </div>
  )
}

export default Timer
