import React, { useState } from "react";
import { use } from "react";
import style from "./Toogle.module.css";

const Toogle = () => {
  const [task, setTask] = useState();
  const[prio, setPrio] = useState()
  const[date,setDate] = useState()
  const [newtask, setNewtask] = useState([]);

  function taskName(e) {
     setTask(e.target.value)
    console.log(task);  
  }

 function priority(e){
        setPrio(e.target.value)
 }
 function changeDate(e){
         setDate(e.target.value)
 }
  function updateName() {
    setNewtask((prev) => ([...prev, task,prio,date]));      
  }
  

  return (
    <div className={style.task}>
      <div className={style.taskheading}>
            <h1>Task Sheduler</h1>
      </div>

          <input
            type="text" placeholder="Enter the Task" onChange={taskName}/>
          <select onClick={priority}><option> Top priority</option></select>
          <input  onChange={changeDate} type="date" />
          <button onClick={updateName}>Add Task</button>
        
        

          {newtask.map((t, idx) => {
            return <h1 key={idx}>{t}</h1>;
          })}
     


    </div>
  );
};
export default Toogle;
