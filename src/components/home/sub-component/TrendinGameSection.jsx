import React from "react";
import { GameFour, GameOne, GameThree, GameTwo} from "../../../assets/images";
import { Link } from "react-router-dom";
import { SvgFlashIcon } from "../../../assets/svg-files/SvgFiles";

const TrendinGameSection = () => {

  const games = [
    {
      id: 1,
      image: GameOne,
      TotalFolowers: "40",
    },
    {
      id: 2,
      image: GameTwo,
      TotalFolowers: "40",
    },
    {
      id: 3,
      image: GameThree,
      TotalFolowers: "40",
    },
    {
      id: 3,
      image: GameFour,
      TotalFolowers: "40",
    },
  ];
  return (
    <section className="TrendingGame-Section">
      <div className="container">
        <div className="top-heading top-heading-left">
          <h3>Currently Trending Games</h3>
          <Link to="/" className="btn btn-secondary">see all</Link>
        </div>
          <div className="game-list">
            <ul>
              {games.map((game) => (
                <li key={game.id}>
                  <Link to="#" className="game-card">
                    <div className="game-image">
                        <span style={{ backgroundImage: `url(${game.image})` }}></span>
                    </div>
                      <h4><SvgFlashIcon /> {game.TotalFolowers} Followers</h4>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="midile-content">
            <h3>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
          </div>
        </div>
    </section>
  );
};

export default TrendinGameSection;
