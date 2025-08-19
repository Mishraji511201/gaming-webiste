import React from "react";
import { IndustryArVrDesignIcon, IndustryArVrSolutionIcon, IndustryBg, IndustryMobileIcon, IndustryModelDesignIcon, IndustryPcIcon, IndustryPsIcon} from "../../../assets/images";
import { Link } from "react-router-dom";
import { SvgArrowIcon } from "../../../assets/svg-files/SvgFiles";

const IndustrySection = () => {

  
  return (
    <section className="Industry-Section" style={{ backgroundImage: `url(${IndustryBg})` }}>
      <div className="container">
         <div className="top-heading">
            <h3>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
         </div>
         <div className="industry-list">
            <ul>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryMobileIcon} alt="Mobile Game Development" /></span>
                        </div>
                        <h3>Mobile Game Development</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryPcIcon} alt="PC Game Development" /></span>
                        </div>
                        <h3>PC Game Development</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryPsIcon} alt="PS4 Game Development" /></span>
                        </div>
                        <h3>PS4 Game Development</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryArVrSolutionIcon} alt="AR/VR Solutions" /></span>
                        </div>
                        <h3>AR/VR Solutions</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryArVrDesignIcon} alt="AR/ VR design" /></span>
                        </div>
                        <h3>AR/ VR design</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
                <li>
                    <div className="IndutryCard">
                        <div className="IndutryIcon">
                            <span><img src={IndustryModelDesignIcon} alt="3D Modelings" /></span>
                        </div>
                        <h3>3D Modelings</h3>
                        <Link to="" className="arrow-icon"><SvgArrowIcon/></Link>
                    </div>
                </li>
            </ul>
         </div>

        </div>
    </section>
  );
};

export default IndustrySection;
