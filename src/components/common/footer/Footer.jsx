import React from "react";
import { Link } from "react-router-dom";
import {
  SvgfacebokIcon,
  SvgInstagramIcon,
  SvgLinkedinIcon,
  SvgTwiterIcon,
} from "../../../assets/svg-files/SvgFiles";
// import {
//   SvgFaceBookIcon,
//   SvgFooterMenuIcon,
//   SvgInstagramIcon,
//   SvgLinkedinIcon,
//   SvgWhatAppIcon,
//   SvgYouTubeIcon,
// } from "../../../assets/svg-files/SvgFiles";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="ftr-top">
        <div className="container">
          <div className="ftr-flex">
            <div className="ftr-inner-flex-30">
              <div className="ftrlogo-withdescrp">
                <div className="logo">
                  <Link to="/">LOGO</Link>
                </div>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.{" "}
                </p>
              </div>
            </div>
            <div className="ftr-inner-flex-50">
              <div className="ftrmenu-flx">
                <div className="ftr-links">
                  <h5>About us</h5>
                  <ul>
                    <li>
                      <Link to="#">Zeux</Link>
                    </li>
                    <li>
                      <Link to="#">Portfolio</Link>
                    </li>
                    <li>
                      <Link to="#">Careers</Link>
                    </li>
                    <li>
                      <Link to="#">Contact us</Link>
                    </li>
                  </ul>
                </div>
                <div className="ftr-links">
                  <h5>Contact Us</h5>
                  <div className="ftr-adrs">
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry.{" "}
                    </p>
                    <p>+908 89097 890</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="ftr-inner-flex-20">
              <div className="social-icons">
                <ul>
                  <li>
                    <Link to="#">
                      <SvgfacebokIcon />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <SvgInstagramIcon />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <SvgTwiterIcon />
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <SvgLinkedinIcon />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ftr-copyright">
        <div className="container">
          <div className="copyright">
            <p>Copyright ® 2021 Lorem All rights Rcerved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
