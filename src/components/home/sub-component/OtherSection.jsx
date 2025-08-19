import React from "react";
import { OtherImg} from "../../../assets/images";
import { Link } from "react-router-dom";

const OtherSection = () => {

  
  return (
    <section className="Other-Section">
      <div className="container">
        <div className="other-main">
            <div className="other-descrp">
                <h3>Lorem Ipsum</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
            </div>
            <div className="other-img">
                <img src={OtherImg} alt="" />
            </div>
        </div>
        </div>
    </section>
  );
};

export default OtherSection;
