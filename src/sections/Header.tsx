import { NavLink } from "react-router";

function Header() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-row">
          <a className="brand" href="#home">
            NovaForge
          </a>
          <nav aria-label="Primary navigation">
            <ul className="nav-list">
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/"
                >
                  Home{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/profile"
                >
                  Profile{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/about"
                >
                  About{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/todo"
                >
                  Todo{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/todo/show"
                >
                  Get Todo{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/todo/create"
                >
                  Create Todo{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) => (isActive ? "active" : "")}
                  to="/todo/edit"
                >
                  Edit Todo{" "}
                </NavLink>
              </li>
            </ul>
          </nav>
          <a className="btn btn-sm btn-outline" href="#contact">
            Book a Call
          </a>
        </div>
      </header>
    </>
  );
}
export default Header;
