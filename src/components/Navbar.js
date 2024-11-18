import { Link } from 'react-router-dom';
import '../styling/Navbar.scss'; 

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-links">
                <Link className="nav-link" to="/">Home</Link>
                <Link className="nav-link" to="/about">About</Link>
                <Link className="nav-link" to="/contact">Contact</Link>
                <Link className="nav-link" to="/countries">Countries</Link>
            </div>
        </nav>
    );
};

export default Navbar;
