import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const navigate = useNavigate();
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      style={{
        padding: "12px",
        background: "#007bff",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>
        <button onClick={() => navigate("/")} style={{ marginRight: "10px" }}>
          Home
        </button>

        <Link to="/users" style={{ color: "white" }}>
          Users
        </Link>
      </div>

      <button onClick={toggleTheme}>Toggle Theme</button>
    </nav>
  );
}

export default Navbar;
