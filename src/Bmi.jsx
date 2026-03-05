import React, { useState } from 'react'
import style from './Bmi.module.css'

const Bmi = () => {
  const [weight, setWeight] = useState()
  const [height, setHeight] = useState()
  const [bmi, setBmi] = useState()
  const [cal, setCal] = useState("")

  function bodyWeight(e) {
    setWeight(e.target.value)
  }

  function bodyheight(e) {
    setHeight(e.target.value)
  }

  function calculation() {
    let a = Number(height) / 100
    let result = (Number(weight) / Number(a * a))
    setBmi(result)
    console.log(bmi)
  }

  function bmiCalculation(e) {

    if (bmi >= 10 && bmi < 18.5) {
      setCal("underweight");
      console.log(cal);

    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
      setCal("Normal");
      console.log(cal);

    }
    else if (bmi >= 25 && bmi <= 29.9) {
      setCal("overweight");
      console.log(cal);

    }
    else if (bmi >= 30 && bmi < 40) {
      setCal("obese");
      console.log(cal);

    }
    else if (bmi < 10 || bmi >= 40) {
      setCal("invalid bmi")
    }
  }


  return (
   
    
    <div className={style.box}>
      <input type="number" placeholder='Enter your weight in kg' onChange={bodyWeight} />
      <input type="number" placeholder='Enter your height in cm' onChange={bodyheight} />
      <button onClick={calculation}>BMI value</button>
      <button onClick={bmiCalculation}>Category</button>
    
      <div className={style.boxone}>
          <h1>BMI value is:{bmi}</h1>
          <h1>Your BMI classified as :{cal}</h1>
      </div>
         </div>
    
  )
}

export default Bmi
