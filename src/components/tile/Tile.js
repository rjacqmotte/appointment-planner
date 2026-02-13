import { React } from "react";

// Displays the details of each contact or appointment
export const Tile = ({ name, description }) => {

  return (
    <div className="tile-container">
      <p className="tile-title">{name}</p>
      {Object.values(description).map((element, index) => {
        return <p className="tile" key={index}>{element}</p>;
      })}
      <br />
    </div>
  );
};
