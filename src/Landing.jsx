import style from "./Landing.module.css"
import{Link} from 'react-router-dom'

const Landing = () => {
    return (
        <div className={style.land}>
            <h1 className={style.head}>Landing</h1>
            <div className={style.btn}>
              <button> <Link to={"/home"}>Home</Link></button>
              <button> <Link to={"/login"}>Login</Link></button>
                  
            </div>
        </div>
    )
}
export default Landing



