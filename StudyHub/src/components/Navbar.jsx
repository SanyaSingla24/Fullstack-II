import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

 function handleLogout() {
  sessionStorage.removeItem("isLoggedIn");
  setIsLoggedIn(false);
  navigate("/login", { replace: true });
}

  return (
    <nav>
      <h2>STUDYHUB</h2>

      <NavLink to="/">Home</NavLink>{" "}
      <NavLink to="/login">Login</NavLink>{" "}
      <NavLink to="/tasks">Tasks</NavLink>{" "}
      <NavLink to="/profile">Profile</NavLink>

      {isLoggedIn && (
        <button onClick={handleLogout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;