import React,{useState} from 'react'

function Forms() {
    const [name,setName]=useState("");
    const[abc,n]=useState("");
    // function input(e){
    //     setName(e.target.value)
    // }
  return (
    <>
    <form>
        <input type='text' onChange={(e)=>{setName(e.target.value)}}/> name
        <input type='text' onChange={(e)=>{n(e.target.value)}}/> 
        <h1>name={abc}</h1>
    </form>
    </>
  )
}

export default Forms