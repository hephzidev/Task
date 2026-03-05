import React, { useState } from 'react'
import style from "./Temperature.module.css" 

const Temperature = () => {
  const[num, setNum] = useState()
  const [num1, setNum1] = useState()
         

  function container(e){
     setNum(e.target.value)
 }

 function checking(e){
 if(Number(num)<=0 && Number(num)>-50){
   setNum1("Freezing")
 }
 else if(Number(num)>0 && Number(num)<=15)
  {
   setNum1("Cold")
 }
 else if(Number(num)>=16 && Number(num)<=30){
  setNum1("Warm")
 }
 else if(Number(num)>=31 && Number(num)<=45){
   setNum1("Hot")
 }
 else if(Number(num)<-50 && Number(num)>45){
  setNum1("Invalid Temperature")
 }
else{
  setNum1("Invalid Temperature")
}
 }


  return (
    <div className={style.box}>
      <input type="number" placeholder='Enter the temperature' onChange={container}/>
      <button className={style.btn} onClick={checking}>Enter</button>
      <h1 className={num1 == 'Freezing'? style.freezing: style.default}>{num1}</h1>
    </div>
  )
}

export default Temperature
