import React from "react";
function Todo({task,index,deleteTask,check}) {
  return (
      <div className="task">
        <p key={index}>{task}</p>
        <div className="butons">
          <input type="checkbox" className="check" onChange={check}/>
          <button className="delete" onClick={()=>deleteTask(index)}>Delete</button>
        </div>
      </div>
  );
}

export default Todo;
