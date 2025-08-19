import React from "react";
import { Link } from "react-router-dom";
import { CryLogo, Gamepad, UnityLogo, UnrealLogo } from "../../../assets/images";


const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="bnr-main">
          <div className="bnr-content">
            <h6 className="tagline">3D game Dev</h6>
            <h1>
              Work that we <br /> produce for our clients
            </h1>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard.
            </p>
            <div className="bnr-btn">
              <Link to="#" className="btn btn-primary btn-rounded">
                Get more details
              </Link>
            </div>
          </div>
          <div className="bnr-image">
            <img src={Gamepad} alt="Game Controller" className="gamepad" />
            <div className="engine-logos">
              <img src={CryLogo} alt="CryEngine" className="logo cry" />
              <img src={UnrealLogo} alt="Unreal Engine" className="logo unreal" />
              <img src={UnityLogo} alt="Unity" className="logo unity" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
