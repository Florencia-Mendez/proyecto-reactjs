import { Link } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar">
            <div className="container">
                <Link className="navbar-brand" to="/">MiShop</Link>

                <ul className="navbar-enlaces">
                    <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/productos">Productos</Link></li>
                </ul>
            </div>
        </nav>
    );
};
export default Header;