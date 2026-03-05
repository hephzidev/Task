import React, { useState } from "react";
import style from "./Userdetails.module.css";

const userdetails = () => {
  const [userdetails, setUserdetails] = useState({
    name: "Arun",
    age: 23,
    mark: 85,
    email: "arun@gmail.com",
  });
  const [newdetails, setNewdetails] = useState({
    name: "",
    age: "",
    mark: "",
    email: ""
  });

  function studentDetails(e) {
    setUserdetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function updateDetails() {
    setNewdetails(userdetails)
  }

  return (
    <div className={style.main}>
      <input
        type="text"
        placeholder="Enter student name"
        name="name"
        onChange={studentDetails}
      />
      <input
        type="number"
        placeholder="Enter the mark"
        name="mark"
        onChange={studentDetails}
      />
      <input
        type="number"
        placeholder="Enter the age"
        name="age"
        onChange={studentDetails}
      />
      <input
        type="text"
        placeholder="Enter the email address"
        name="email"
        onChange={studentDetails}
      />
      <button onClick={updateDetails}>Update the details</button>
      <h1>Name :{newdetails.name}</h1>
      <h1>Age :{newdetails.age}</h1>
      <h1>Mark :{newdetails.mark}</h1>
      <h1>Email :{newdetails.email}</h1>
    </div>
  );
};

export default userdetails;
