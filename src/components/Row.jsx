// Import Tile component

import Tile from "./Tile";

// Display five tiles in one row
function Row({ guess = "", statuses = [] }) {
  // Convert the guess into individual letters
  const letters = guess.split("");

  return (
    <div className="row">

      {/* Create five tiles */}
      {[0, 1, 2, 3, 4].map((index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={statuses[index] || ""}
        />
      ))}

    </div>
  );
}

export default Row;
