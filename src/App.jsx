
import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import "./App.css";

// List of accepted five-letter words
const WORD_LIST = [
  "APPLE", "BEACH", "BREAD", "BRAVE", "BRAIN",
  "CHAIR", "CLOUD", "DANCE", "DREAM", "EARTH",
  "FAITH", "FLAME", "FLOOR", "FRUIT", "GHOST",
  "GRAPE", "GREEN", "HEART", "HOUSE", "HAPPY",
  "JUICE", "KNIFE", "LEMON", "LIGHT", "MONEY",
  "MOUSE", "MUSIC", "NIGHT", "OCEAN", "OLIVE",
  "PEACE", "PIZZA", "PLANT", "PLANE", "PHONE",
  "POWER", "QUEEN", "QUICK", "RADIO", "RIVER",
  "ROBOT", "ROUND", "SHEEP", "SHIRT", "SMILE",
  "SNAKE", "SPACE", "STONE", "STORE", "SUGAR",
  "TABLE", "TIGER", "TRAIN", "TRUCK", "UNCLE",
  "VIDEO", "WATER", "WORLD", "WRITE", "YOUTH",
  "ZEBRA", "ABOUT", "ABOVE", "ACTOR", "ADULT",
  "AFTER", "AGAIN", "AGENT", "ALARM", "ALBUM",
  "ALERT", "ANGLE", "ANGRY", "AWARD", "BASIC",
  "BLACK", "BLIND", "BLOCK", "BOARD", "BOOST",
  "BOUND", "BREAK", "BRING", "BUILD", "BUYER",
  "CARRY", "CAUSE", "CHECK", "CHILD", "CLEAN",
  "CLEAR", "CLICK", "CLOSE", "COLOR", "COULD",
  "COUNT", "COVER", "CYCLE", "DAILY", "DEATH",
  "DEPTH", "DOUBT", "DOZEN", "DRIVE", "ENJOY",
  "ENTER", "ERROR", "EVENT", "EXACT", "EXIST",
  "EXTRA", "FIELD", "FINAL", "FIRST", "FOCUS",
  "FORCE", "FORTH", "FOUND", "FRESH", "FRONT",
  "FUNNY", "GIANT", "GIVEN", "GLASS", "GREAT",
  "GROUP", "GUARD", "GUIDE", "HUMAN", "IMAGE",
  "INDEX", "INNER", "ISSUE", "LARGE", "LEARN",
  "LEVEL", "LOCAL", "MAJOR", "MATCH", "MAYBE",
  "METAL", "MODEL", "MONTH", "MOTOR", "MOUNT",
  "MOUTH", "MOVIE", "NEVER", "NEWLY", "NOISE",
  "NORTH", "OFFER", "ORDER", "OTHER", "PAINT",
  "PANEL", "PAPER", "PARTY", "PEACH", "PHASE",
  "PIECE", "PILOT", "PLACE", "POINT", "PRICE",
  "PRIDE", "PRIME", "PRINT", "PRIZE", "PROOF",
  "PUSHY", "RADAR", "RAISE", "RANGE", "RAPID",
  "REACH", "READY", "RIGHT", "RISKY", "SCALE",
  "SCORE", "SENSE", "SERVE", "SHARE", "SHEET",
  "STATE", "STILL", "STUDY", "STYLE", "SWEET",
  "TEACH", "THEME", "THERE", "THING", "THINK",
  "THREE", "TODAY", "TOTAL", "TOUCH", "TOWER",
  "TRACE", "TRADE", "TREAT", "TREND", "TRIAL",
  "TRUST", "TRUTH", "UNDER", "UNION", "UNTIL",
  "UPPER", "USUAL", "VALUE", "VISIT", "VOICE",
  "WASTE", "WATCH", "WHILE", "WHITE", "WHOLE",
  "WOMAN", "WORRY", "WORSE", "WORST", "WOULD",
  "SHELF", "SHIFT", "SHOCK", "SHORT", "SIGHT",
  "SKILL", "SLEEP", "SMALL", "SMART", "SOLID",
  "SOLVE", "SOUND", "SOUTH", "SPEED", "SPELL",
  "SPEND", "SPORT", "STAFF", "STAGE", "START"
];

// Compare the guess with the answer
function checkGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remainingLetters = {};

  // First check letters in the correct positions
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
    } else {
      remainingLetters[solution[i]] =
        (remainingLetters[solution[i]] || 0) + 1;
    }
  }

  // Then check letters in the wrong positions
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    if (remainingLetters[guess[i]] > 0) {
      result[i] = "present";
      remainingLetters[guess[i]]--;
    }
  }

  return result;
}

// Main App component
function App() {
  // Choose a random answer when the game starts
  const [solutionWord, setSolutionWord] = useState(
    () => WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]
  );

  // Store the player's current guess
  const [currentGuess, setCurrentGuess] = useState("");

  // Store previously submitted guesses
  const [pastGuesses, setPastGuesses] = useState([]);

  // Store the game status
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  // Store messages shown to the player
  const [message, setMessage] = useState("");

  // Submit the current guess
  function handleSubmit() {
    if (gameStatus !== "IN_PROGRESS") return;

    // Check that the player entered five letters
    if (currentGuess.length !== 5) {
      setMessage("Not enough letters!");
      return;
    }

    // Check whether the guess is in our word list
    if (!WORD_LIST.includes(currentGuess)) {
      setMessage("Word not in list!");
      return;
    }

    // Check the letters against the answer
    const statuses = checkGuess(currentGuess, solutionWord);

    // Save the submitted guess
    const updatedGuesses = [
      ...pastGuesses,
      { word: currentGuess, statuses }
    ];

    setPastGuesses(updatedGuesses);
    setCurrentGuess("");
    setMessage("");

    // Check whether the player won
    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    }

    // Check whether the player used all six attempts
    else if (updatedGuesses.length === 6) {
      setGameStatus("LOST");
    }
  }

  // Handle physical keyboard input
  function handleKeyPress(event) {
    if (gameStatus !== "IN_PROGRESS") return;

    const key = event.key;

    if (key === "Enter") {
      handleSubmit();
    } else if (key === "Backspace") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
    } else if (/^[a-zA-Z]$/.test(key)) {
      setCurrentGuess((previous) => {
        if (previous.length < 5) {
          return previous + key.toUpperCase();
        }

        return previous;
      });

      setMessage("");
    }
  }

  // Listen for physical keyboard presses
  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);

    // Remove the listener when the component updates or closes
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  });

  // Handle clicks on the on-screen keyboard
  function handleVirtualKey(key) {
    if (key === "ENTER") {
      handleSubmit();
    } else if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
    } else {
      setCurrentGuess((previous) => {
        if (previous.length < 5) {
          return previous + key;
        }

        return previous;
      });

      setMessage("");
    }
  }

  // Restart the game
  function restartGame() {
    setSolutionWord(
      WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]
    );
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  }

  // Find the strongest color for each keyboard letter
  const keyboardColors = {};

  pastGuesses.forEach(({ word, statuses }) => {
    word.split("").forEach((letter, index) => {
      const status = statuses[index];
      const previous = keyboardColors[letter];

      if (
        status === "correct" ||
        (status === "present" && previous !== "correct") ||
        (!previous && status === "absent")
      ) {
        keyboardColors[letter] = status;
      }
    });
  });

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the five-letter word!</p>
      </header>

      {/* Display game messages */}
      <div className="message">{message}</div>

      {/* Display the six-row game board */}
      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
      />

      {/* Display the on-screen keyboard */}
      <Keyboard
        onKeyPress={handleVirtualKey}
        keyboardColors={keyboardColors}
      />

      {/* Display the game-over message */}
      {gameStatus !== "IN_PROGRESS" && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>
              {gameStatus === "WON" ? "Congratulations!" : "Game Over!"}
            </h2>

            <p>
              {gameStatus === "WON"
                ? "You guessed the correct word!"
                : "Better luck next time!"}
            </p>

            <p>
              The correct word was: <strong>{solutionWord}</strong>
            </p>

            <button className="restart-button" onClick={restartGame}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
