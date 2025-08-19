import React from "react";
import { OtherImg, ProjectFive, ProjectFour, ProjectOne, ProjectSix, ProjectThree, ProjectTwo} from "../../../assets/images";
import { Link } from "react-router-dom";
import NewsLetterSection from "./NewsLetterSection";

const RecentProjectsSection = () => {

  
  return (
    <section className="RecentProject-Section">
      <div className="container">
          <div className="top-heading">
            <h3>Our Recent Projects</h3>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
         </div>
        <div className="projects-list">
           <ul>
            <li>
              <div className="project-image">
                <img src={ProjectOne} alt="Projects" />
              </div>
            </li>
            <li>
              <div className="project-image">
                <img src={ProjectTwo} alt="Projects" />
              </div>
            </li>
            <li>
              <div className="project-image">
                <img src={ProjectThree} alt="Projects" />
              </div>
            </li>
            <li>
              <div className="project-image">
                <img src={ProjectFour} alt="Projects" />
              </div>
            </li>
            <li>
              <div className="project-image">
                <img src={ProjectFive} alt="Projects" />
              </div>
            </li>
            <li>
              <div className="project-image">
                <img src={ProjectSix} alt="Projects" />
              </div>
            </li>
           </ul>
           <div className="seeall-btn">
             <Link to="/" className="btn btn-secondary">see all</Link>
           </div>
        </div>
        <NewsLetterSection />
        </div>
    </section>
  );
};

export default RecentProjectsSection;
