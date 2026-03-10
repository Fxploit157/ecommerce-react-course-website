import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={"/"} className="navbar-brand">
          ShopHub
        </Link>

        <div className="navbar-links">
          <Link
            style={{
              fontSize: "25px",
              color: "#0d0d0e",
              textShadow: "1px 2px 1px #8b8888",
            }}
            to={"/"}
            className="navbar-link"
          >
            Home
          </Link>
          <Link
            to={"checkout"}
            className="navbar-link"
            style={{
              fontSize: "25px",
              color: "#0d0d0e",
              textShadow: "1px 2px 1px #8b8888",
            }}
          >
            Cart
          </Link>
        </div>
        <div>
          <div className="navbar-auth">
            <div className="navbar-auth-links">
              <Link to={"/auth"}>
                <button className="btn btn-secondary">Login</button>
              </Link>
              <Link to={"/auth"}>
                {" "}
                <button className="btn btn-primary">Sign up</button>{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
