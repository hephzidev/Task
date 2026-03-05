import React, { useState } from 'react'

const count = () => {
    const[num, setNum] = useState(10)
   

    function increaseNumber(e){
      setNum(num+1)
    }
    function decreaseNumber(e){
      setNum(num-1)
    }

  return (
    <div>
       
      <button onClick={increaseNumber}>Increase</button>
      <button onClick={decreaseNumber}>Decrease</button>
      <h1>{num}</h1>
    </div>
  )
}

export default count
