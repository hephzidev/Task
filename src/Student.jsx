import React, { useState } from 'react'

const Student = () => {
    const[stu, setStu] = useState({
      name:"mabel",
        age:20,
        grade:"A+"
    })
  

  return (
    <div>
           <h1>Student keys</h1>
           <h1>Name :{stu.name}</h1>
           <h1>Age:{stu.age}</h1>
           <h1>Grade :{stu.grade}</h1>
      
    </div>
  )
}

export default Student
