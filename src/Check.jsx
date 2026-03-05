
import { useState } from 'react';

const Check = () => {
   const [num1, setNum1] = useState()
   const [num2, setNum2] = useState()
   const [num3, setNum3] = useState([])

   function printNumberOne(e) {
      setNum1(e.target.value)
   }

   function printNumberTwo(e) {
      setNum2(e.target.value)
   }

   function printTotalNumbers(e) {
      let arr = []
       if(Number(num1)>Number(num2)){
         alert("Second number must be Greater than First number")
      }
      for (let i = Number(num1); i <= Number(num2); i++) {
         arr.push(i)
      }
      console.log(arr);
      setNum3(arr)  
    
      
   }
 

   return (
      <div>
         <input type="number" placeholder='Enter the first number' onChange={printNumberOne} />
         <input type="number" placeholder='Enter the second number' onChange={printNumberTwo} />
         <button onClick={printTotalNumbers}>Print</button>

         {
            num3.map((num, i) => {
               return (
                  <div key={i}>
                     <h3 >number {i} is {num}</h3>

                  </div>
               )
            })
         }

      </div>
   )
}

export default Check


// [<h3>1</h3>, <h3>2</h3>,<h3>3</h3>]