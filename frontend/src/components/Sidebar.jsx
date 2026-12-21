import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Profile", path: "/profile" },
    { name: "Internships", path: "/internships" },
    { name: "CV Analysis", path: "/cv-analysis" },
    { name: "Skill Gap", path: "/skill-gap" },
    { name: "AI Assistant", path: "/ai-assistant" },
    { name: "Applications", path: "/applications" },
  ];

  return (
    <aside className="student-sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <NavLink
        to="/login"
        className="sidebar-logout"
        onClick={() =>
          sessionStorage.removeItem("access_token")
        }
      >
        Logout
      </NavLink>
    </aside>
  );
}

export default Sidebar;