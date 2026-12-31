import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'

function UseRefDemo() {
    const nameRef=useRef("");
    const passwordRef=useRef("");
    // useEffect(()=>{
    //     nameRef.current.focus();
    // },[]);
    useEffect(()=>{
        passwordRef.current.focus();
    },[]);
  return (
    <div>
      UserName: <input type="text" ref={nameRef} /> 
      <br/>
      Password: <input type="text" ref={passwordRef} />
    </div>
  )
}

export default UseRefDemo
