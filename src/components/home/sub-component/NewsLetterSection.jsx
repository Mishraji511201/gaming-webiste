import React from "react";
import { OtherImg} from "../../../assets/images";
import { Link } from "react-router-dom";

const NewsLetterSection = () => {

  
  return (
    <section className="NewsLetter-Section">
      <div className="container">
        <div className="other-main">
            <div className="other-descrp">
                <h3>Lorem Ipsum</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
            </div>
        </div>
        <div className="newsletr-main">
                 <div className="newsletr-content">
                 <h3>Stay in the loop</h3>
                 <p>Subscribe to receive the latest news and updates about TDA.</p>
                 <p>We promise not to spam you!</p>
        </div> 
        <div className="newsletr-input">
              <input type="email" placeholder="Enter email address" />
              <button className="btn btn-primary">Continue</button>
        </div>
        </div>
        </div>
    </section>
  );
};

export default NewsLetterSection;
