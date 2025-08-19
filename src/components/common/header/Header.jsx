import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
   const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const handleMenuOpen = () => {
    document.body.classList.add("navigation-open");
  };
  const handleMenuClose = () => {
    document.body.classList.remove("navigation-open");
  };
  return (
    <header className={isFixed ? "fixed" : ""}>
      <div className="container">
        <div className="hdr-main">
          <div className="logo">
            <Link to="/">
              LOGO
            </Link>
          </div>
          <div className="hdr-inner">
          <div className="hdr-navigation">
            <nav>
              <ul>
                <li>
                  <Link to="/" className="active">Home</Link>
                </li>
                <li>
                  <Link to="/">About Us</Link> 
                </li>
                <li>
                  <Link to="/">Portfolio</Link>
                </li>
                <li>
                  <Link to="/">News</Link>
                </li>
              </ul>
            </nav>
               <div className="close-menu" onClick={handleMenuClose}><span></span></div>
          </div>
          <div className="hdr-right">
            <button className="btn btn-primary">Contact us</button>
              <div className="menu-icon" onClick={handleMenuOpen}><span></span></div>
          </div>
        </div>
      </div>
      </div>
      <div className="overlay"></div>
    </header>
  );
};

export default Header;
