import React from "react";
import { Tile } from "../tile/Tile";

// Displays the list of contacts or appointments.
export const TileList = ({ arrayToDisplay }) => {
  return (
    <>
      {arrayToDisplay.map((tile, index) => { return (
          <Tile name={tile.name} description={tile.description} key={index} />
      )})}
    </>
  );
};
