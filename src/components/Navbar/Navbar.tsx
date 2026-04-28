import "./Navbar.css";
import { Link } from "react-router-dom";
import { FaMagnifyingGlass, FaUser, FaCartShopping } from "react-icons/fa6";
import { useState } from "react";
import Logo from "../../assets/logo.svg";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          {/* logo from https://logoipsum.com/ */}
          <Link to="/">
            <img src={Logo} alt="Logo" className="logo" />
          </Link>
          <div className="link-wrapper">
            <Link to="/products" className="navbar-link">
              Products
            </Link>
            <Link to="/products" className="navbar-link">
              Products
            </Link>
            <Link to="/products" className="navbar-link">
              Products
            </Link>
            <Link to="/products" className="navbar-link">
              Products
            </Link>
          </div>
        </div>

        <div className="navbar-options">
          <div className="searchbar-container">
            <div className="searchbar">
              <input type="text" placeholder="Search products..." />
              <button className="search-button">
                <FaMagnifyingGlass />
              </button>
            </div>
          </div>
          <div className="cart-wrapper">
            <FaCartShopping />
          </div>

          <div
            className="account-wrapper"
            // onClick={() => setLoggedIn((prev) => !prev)}
          >
            <Link to="/login">
              <span>{loggedIn ? "Account" : "Login"}</span>
            </Link>
            <FaUser className="profile-button" />
          </div>
        </div>
      </div>
    </div>
  );
}
