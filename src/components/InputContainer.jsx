import React from 'react'

function InputContainer({value,write,addToDo}) {
  return (
    <div className='input-container'>
    <input type="text" className="input" value={value} onChange={write}/>
  <button className="add" onClick={addToDo}>ADD</button>
    </div>
  )
}

export default InputContainer