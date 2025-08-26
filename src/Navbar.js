import {Link} from 'react-router-dom';
const Navbar = () => {
    return ( 
        <nav className="navbar">
            <h1>Your Task App</h1>
            <div className="links">
                <Link to="/">TO DO List</Link>
                <Link to="/notes">Notes</Link>
        </div>
        </nav>
     );
}
 
export default Navbar;