import style from "./Home.module.css"
import{Link} from "react-router-dom"
const Home=()=>{
    return(
         <div className={style.home}>
                   <h1 className={style.head}>Welcome to Homepage :)</h1>
                   <div className={style.btn}>
                    <button> <Link to={"/login"}>Login</Link></button>
                       <button> <Link to={"/"}>Land</Link></button>
               </div>
            </div>         
    ) 
} 
export default Home


