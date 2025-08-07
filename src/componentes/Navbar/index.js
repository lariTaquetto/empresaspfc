import { Link } from "react-router-dom"
import './Navbar.css'

const Navbar = () =>{
    return(
        <div className="navbar-tricolor">
            <Link className="nav-link-tricolor" to="/">Home</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link className="nav-link-tricolor" to="/servicos">Serviços</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link className="nav-link-tricolor" to="/contato">Contato</Link>
        </div>
    )
}
export default Navbar