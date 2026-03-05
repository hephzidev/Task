import React, { useState } from 'react'
import style from './Speed.module.css'

const Speed = () => {
    const[speed, setSpeed] =useState()
    const[speed1, setSpeed1] = useState()

   function speedWarning(e){
    setSpeed(e.target.value)
    }

    function speedCalculation(e){

    if(Number(speed)>=0 && Number(speed)<=30){
        setSpeed1("slow")   
    }
    else if(Number(speed)>=31 && Number(speed)<=60){
        setSpeed1("normal");
    }
    else if(Number(speed)>=61 && Number(speed)<=100){
        setSpeed1("fast")
    }
    else if(Number(speed)>=101 && Number(speed)<=200){
        setSpeed1("over speed")
    }
    else{
        setSpeed1("Invalid speed")
    }
   } 

  return (
    <div className={style.division}>
      <input className={style.myinput} type="text" placeholder='Enter the speed' onChange={speedWarning}/>
      <button className={style.btn} onClick={speedCalculation}>print</button>
      <h1 className={speed1=='Invalid speed'? style.head : style.default}>{speed1}</h1>
    </div>
  )
}

export default Speed
