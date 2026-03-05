import React, { useState } from 'react'

const Table = () => {
    const[num, setNum] = useState("")
    const[num1, setNum1] = useState("")
    const[table, setTable] = useState("")
    const[outputs, setOutputs] = useState([])
    const[check, setCheck] = useState("")
    

  function firstNumber(e){
    setNum(e.target.value)
  } 
  function secondNumber(e){
    setNum1(e.target.value)
  }   
  function multiplicationNumber(e){
        setTable(e.target.value) 
  } 
    
       
  function tableGenerator(){
       let arr=[]
        for(let i=Number(num); i<=Number(num1); i++){
           arr.push(i) 
        }
        setOutputs(arr)
        setCheck(table)
        setNum("")
        setNum1("")
        setTable("")            
  }

  

  return (
    <div>
      <input type="number" placeholder='Enter the first number' value={num} onChange={firstNumber}/>
      <input type="number" placeholder='Enter the second number' value={num1} onChange={secondNumber}/>
      <input type="number" placeholder='Enter the number of the table' value={table} onChange={multiplicationNumber}/>
      <button onClick={tableGenerator}>Print tables</button>
      {
        outputs.map((output,idx)=>{
          return(
            
            <h3 key={idx}>{output}x{check} = {output*check}</h3>
          )
        }
        )
      }
    
    </div>
  )
}

export default Table
