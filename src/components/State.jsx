import React,{useState} from 'react'

function State() {
    const [count,setcount]=useState(0);
    const[countf,setfact]=useState(5);
    function incount(){
        setcount(count+countf);
    }
    function dcount(){
       setcount(count-countf);
    }
    function factin(){
      setfact(countf+1);
    }
    function factde(){
      setfact(countf-1);
    }
  return (
        <>
        <h1>Counter value is: {count}</h1>
        <button onClick={incount}>Increment</button>
        <button onClick={dcount}>decrement</button>
        <h1>the fact value is {countf}</h1>
        <button onClick={factin}>Increment fact</button>
        <button onClick={factde}>decrement fact</button>
        </>
  )
}

export default State