
import Row from "./Row";

// Display all six rows of the Wordle game
function GameBoard({ pastGuesses, currentGuess }) {
  return (
    <div className="game-board">

      {/* Create six rows */}
      {Array.from({ length: 6 }, (_, index) => {

        // Show submitted guesses
        if (index < pastGuesses.length) {
          return (
            <Row
              key={index}
              guess={pastGuesses[index].word}
              statuses={pastGuesses[index].statuses}
            />
          );
        }

        // Show the current guess
        if (index === pastGuesses.length) {
          return (
            <Row
              key={index}
              guess={currentGuess}
            />
          );
        }

        // Show empty rows
        return <Row key={index} />;
      })}

    </div>
  );
}

export default GameBoard;
