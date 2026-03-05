import React, { useState } from 'react'
import style from "./Objectpro.module.css"

const Objectpro = () => {
    const[student, setStudent] = useState({
        name:"Abisha",
        age:25,
        grade:"A+"
    })
 
  console.log(Object.keys(student));
         
 
  
    
  return (
    <div className={style.box}>
    {
        Object.keys(student).map((s,idx)=>{
            return(
                 <h1 key={idx}>{s}</h1>
            )
        })
    }
    </div>
  )
}

export default Objectpro
