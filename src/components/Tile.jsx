// Create a reusable Tile component

function Tile({ letter, status }) {
  return (
    // Add a CSS class based on the letter status
    <div className={`tile ${status}`}>
      {letter}
    </div>
  );
}

export default Tile;
