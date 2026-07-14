import { NavLink } from "react-router-dom";
import { FaDumbbell } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <FaDumbbell className="nav-icon" />
          <h2>Gym</h2>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/members">All Members</NavLink>
          </li>
          <li>
            <NavLink to="/add-member">Add Member</NavLink>
          </li>
          <li>
            <NavLink to="/active-members">Active</NavLink>
          </li>
          <li>
            <NavLink to="/inactive-members">Inactive</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;