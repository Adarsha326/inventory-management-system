import React from "react";
import "./header.css";

function Header() {
  return (
    <div className=" header_cont">
      <nav className="navbar navbar-expand-lg container">
        <div className="container m-0">
          <a className="navbar-brand nav_brd_cont col-2" href="#">
            <h1 className="nav_brand m-0 text-center p-0">
              IMS
              <span className="nav_brand_span small m-0 d-block">
                super market
              </span>
            </h1>
          </a>
          <div>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item text-light">Admin</li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
