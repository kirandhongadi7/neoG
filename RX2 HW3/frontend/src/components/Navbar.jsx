import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="nav-brand">
          Inventory Admin
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/inventory">Inventory</NavLink>
          <NavLink to="/removed-items">Removed Items</NavLink>
          <NavLink to="/remaining-items">Remaining Items</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
