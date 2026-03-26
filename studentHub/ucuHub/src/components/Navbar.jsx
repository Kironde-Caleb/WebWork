import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333", color: "#fff" }}>
      <h2>UCU Innovators Hub</h2>
      <Link to="/">Projects</Link> |{" "}
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/submit">Submit</Link> |{" "}
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;
