import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        StudentHub<span>.</span>
      </div>

      <p className="sidebar-label">MENU</p>

      <nav className="sidebar-nav">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <span>▦</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/students"
          className={({ isActive }) =>
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <span>♙</span>
          Students
        </NavLink>

      </nav>

      <div className="sidebar-footer">
        StudentHub © 2026
      </div>

    </aside>
  );
}

export default Sidebar;