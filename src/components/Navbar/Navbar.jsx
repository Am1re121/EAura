import { Link } from "react-router-dom";
import {useLocation} from "react-router-dom";
    
function Navbar() {
    const location = useLocation();


    return (
        <nav style={{width:"100%", height:"70px", backgroundColor:"#1A1030", borderTop:"1px solid #39245A", display:"flex", justifyContent:"space-around", alignItems:"center", position:"fixed", bottom:0, left:0, borderRadius:"12px 12px 0 0", boxSizing:"border-box", fontFamily:"Inter, sans-serif"}}>
            
            <Link to="/" style={{textDecoration:"none", color:"#A99BBE", fontSize:"14px", fontWeight:600, ...(location.pathname === "/" ? {color:"#b471f7"} : {})}}>
                Главная
            </Link>

            <Link to="/rating" style={{textDecoration:"none", color:"#A99BBE", fontSize:"14px", ...(location.pathname === "/rating" ? {color:"#b471f7"} : {})}}>
                Рейтинг
            </Link>

            <Link to="/shop" style={{textDecoration:"none", color:"#A99BBE", fontSize:"14px", ...(location.pathname === "/shop" ? {color:"#b471f7"} : {})}}>
                Магазин
            </Link>

        </nav>
    );
}

export default Navbar;
