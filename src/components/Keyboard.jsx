const keyboardRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
];

// Display the on-screen keyboard
function Keyboard({ onKeyPress, keyboardColors }) {
  return (
    <div className="keyboard">

      {keyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>

          {row.map((key) => (
            <button
              key={key}
              className={`key ${
                keyboardColors[key] || ""
              } ${key.length > 1 ? "wide-key" : ""}`}
              onClick={() => onKeyPress(key)}
            >
              {key === "BACKSPACE" ? "⌫" : key}
            </button>
          ))}

        </div>
      ))}

    </div>
  );
}

export default Keyboard;
