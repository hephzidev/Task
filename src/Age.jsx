import React, { useState } from 'react'
import style from "./Age.module.css"

const Age = () => {
    const[age, setAge]= useState()
    const[age1, setAge1] = useState()

  function ageCalculation(e){
            setAge(e.target.value)
  } 

  function calculation(){
    if(Number(age)>=0 && Number(age)<=12){
        console.log("Child");
        setAge1("child")
    }
    else if(Number(age)>=13 && Number(age)<=19){
        console.log("Teenager");
        setAge1("Teenager")
    }
    else if(Number(age)>=20 && Number(age)<=59){
        console.log("Adult");
        setAge1("Adult")
    }
    else if(Number(age)>=60 && Number(age)<=120){
        console.log("Senior");
        setAge1("Senior")
    }
    else{
        console.log("Invalid Age");  
        setAge1("Invalid Age")
    }
  }


  return (

    <div className={style.calculation }>
      <input className={style.myinput}type="Number" placeholder="Enter your age" onChange={ageCalculation}/>
      <button className={style.btn}onClick={calculation}>Print</button>
      <h1 className={age1=='Invalid Age'? style.head : style.default}>{age1}</h1>
    </div>
  )
}

export default Age
