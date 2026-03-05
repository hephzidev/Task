import Check from "./Check.jsx"
import Home from "./Home.jsx"
import Landing from "./Landing.jsx"
import Loginpage from "./Loginpage.jsx"
import Temperature from "./Temperature.jsx"
import Age from './Age.jsx'
import Speed from './Speed.jsx'
import Bmi from './Bmi.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Table from "./Table.jsx"
import Count from "./Count.jsx"
import Student from "./Student.jsx"
import Objectpro from "./Objectpro.jsx"
import Car from "./Car.jsx"
import Userdetails from "./Userdetails.jsx"
import Toogle from "./Toogle.jsx"
const App=()=>{
  return(
    <BrowserRouter>
    <Routes>
      <Route element={<Landing/>} path="/"/>
      <Route element={<Home/>} path="/home"/>
      <Route element={<Loginpage/>} path="/login"/>
      <Route element={<Check/>} path="/check"/>
      <Route element={<Check/>} path="/check"/>
      <Route element={<Temperature/>} path="/temp"/>
      <Route element ={<Age/>} path="/age"/>
      <Route element={<Speed/>} path="/speed"/>
      <Route element={<Bmi/>} path="/bmi"/>  
      <Route element = {<Table/>} path="/tables"/>
      <Route element = {<Count/>} path="/count"/>
      <Route element = {<Objectpro/>} path="/objprop"/>
      <Route element ={<Student/>} path="/student"/>
      <Route element = {<Car/>} path="/car"/>
      <Route element = {<Userdetails/>} path="/getdetails"/>
      <Route element = {<Toogle/>} path="/toogle"/>
    </Routes> 
    </BrowserRouter>   
  )
}
export default App

