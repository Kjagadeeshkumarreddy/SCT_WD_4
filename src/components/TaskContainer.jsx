import React from 'react'
import Todo from './Todo'
function TaskContainer({todo,deleteTask,check}) {
  return (
    <div className='task-container'>
    {
      todo.map((todo,index)=>{
        return <Todo task={todo} index={index} deleteTask={deleteTask} check={check}/>
      })
    }
    </div>
  )
}

export default TaskContainer