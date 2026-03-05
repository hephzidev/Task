import style from "./Login.module.css"
import{Link} from 'react-router-dom'

const Loginpage = () => {
  return (
     <div className={style.login}>
               <h1 className={style.head}>You are logined successfully</h1>
               <div className={style.btn} >
                <button> <Link to={"/home"}>Home</Link></button>
                <button> <Link to={"/"}>Land</Link></button>
              </div>
                  
                      
           </div>
  )
}
export default Loginpage

