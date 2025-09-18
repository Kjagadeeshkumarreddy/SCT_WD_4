import React, { use, useEffect, useState } from "react";
import "./App.css";
import InputContainer from "./components/InputContainer";
import TaskContainer from "./components/TaskContainer";
import Show from "./components/show";
import Progress from "./components/Progress";
function App() {
  const [input, setinput] = useState("");
  const [task, settask] = useState([]);
  const [dispay, setdisplay] = useState("");
  const [count,setcount] =useState(0);
  const [completed,setcompleted] =useState(0);
  function takeInput(e) {
    setinput(e.target.value);
  }
  function addToDo() {
    if (input != "") {
      setcount(count+1)
      setdisplay("Your Task Is Added");
      settask((prevtask) => [...prevtask, input]);
      setinput("");
    }
  }
  function deleteTask(index) {
    setcount(count-1);
    setcompleted(completed-1);
    setdisplay("Your Task Is Deleted");
    settask((prevtask) =>
      prevtask.filter((prevtask, prevtaskindex) => {
        return prevtaskindex != index;
      })
    );
  }
  function check(e){
    if(e.target.checked){
      setcompleted(completed+1);
      setdisplay("Ah you have completed the task");
    }else{
      setcompleted(completed-1);
    }
  }
  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(task))
  },[task])
  useEffect(()=>{
    const tasks=JSON.parse(localStorage.getItem("tasks"));
    settask(tasks)
    setcount(tasks.length);
  setcompleted(tasks.filter(task => task.completed).length);
  },[])
  return (
    <>
      <main>
        <h1>To Do List</h1>
        <Progress count={count} completed={completed}/>
        <InputContainer value={input} write={takeInput} addToDo={addToDo} />
        <TaskContainer todo={task} deleteTask={deleteTask} check={check}/>
      </main>
      <footer>
        <Show content={dispay} />
      </footer>
    </>
  );
}

export default App;
