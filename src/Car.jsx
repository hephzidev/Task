import React, { useEffect, useState } from 'react'
import style from "./Car.module.css"

const car = () => {
  const [car, setCar] = useState({
    make: "Ford",
    model: "EcoSport",
    color: "Orange"
  })
  // function changeColor() {

  // }
  // const [number, setNumber] = useState(0)



  // function increaseNum() {
  //   setNumber((prev) => prev + 3)
  // }

  function changeColor(e) {

    setCar((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    console.log(e);

  }

  // function changeModel(e) {

  //   setCar((prev) => ({ ...prev, model: e.target.value }))
  // }

  // function changeMake(e) {

  //   setCar((prev) => ({ ...prev, make: e.target.value }))
  // }




  return (
    <div className={style.main}>
      <input type="text" placeholder='Enter Car Make' name='make' onChange={changeColor} />
      <input type="text" placeholder="Enter Car Model" name='model' onChange={changeColor} />
      <input type="text" placeholder='Enter Car Color' name='color' onChange={changeColor} />
      <div className={style.submain}>
        {/* <h1>{number}</h1>
        <button onClick={increaseNum}>increase</button>
        <button onClick={decreaseNum} >decrease</button> */}

      </div>

      <div className={style.box}>

        <h1 className={style.one}>{car.make}</h1>
        <h1 className={style.two}>{car.model}</h1>
        <h1 className={style.three}>{car.color}</h1>
        {/* <button onClick={changeMake}>Change Make</button>
        <button onClick={changeModel}>change Model</button>
        <button onClick={changeColor} >Change car Color</button> */}

      </div>
    </div>
  )
}

export default car
