// src/App.js
import React, { useState } from "react";
import "./App.css";

const initialPuzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

function App() {
  const [puzzle, setPuzzle] = useState(initialPuzzle);
  const [messages, setMessages] = useState([
    { text: "Welcome to Sudoku Terminal", color: "cyan" },
  ]);
  const [input, setInput] = useState("");

  const fixedCells = initialPuzzle.map((row) => row.map((val) => val !== 0));

  const printGrid = () => {
    return puzzle
      .map((row, i) => {
        return row
          .map((val) => (val === 0 ? "." : val))
          .join(" ");
      })
      .join("\n");
  };

  const isValidMove = (row, col, num) => {
    // row
    if (puzzle[row].includes(num)) return false;
    // col
    if (puzzle.some((r) => r[col] === num)) return false;
    // box
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let r = startRow; r < startRow + 3; r++) {
      for (let c = startCol; c < startCol + 3; c++) {
        if (puzzle[r][c] === num) return false;
      }
    }
    return true;
  };

  const handleCommand = (cmd) => {
    if (cmd.toLowerCase() === "q") {
      setMessages((prev) => [
        ...prev,
        { text: "Quitting game...", color: "red" },
      ]);
      return;
    }

    if (cmd.toLowerCase() === "x") {
      setPuzzle(initialPuzzle.map((row) => [...row]));
      setMessages((prev) => [
        ...prev,
        { text: "Puzzle reset!", color: "yellow" },
      ]);
      return;
    }

    const parts = cmd.split(" ").map(Number);
    if (parts.length === 3) {
      const [r, c, n] = parts.map((x) => x - 1);
      const num = n + 1;
      if (
        r >= 0 &&
        r < 9 &&
        c >= 0 &&
        c < 9 &&
        num >= 1 &&
        num <= 9 &&
        !fixedCells[r][c]
      ) {
        if (isValidMove(r, c, num)) {
          const newPuzzle = puzzle.map((row) => [...row]);
          newPuzzle[r][c] = num;
          setPuzzle(newPuzzle);
          setMessages((prev) => [
            ...prev,
            { text: `Move accepted: ${num} at (${r + 1}, ${c + 1})`, color: "green" },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            { text: "Invalid move!", color: "red" },
          ]);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          { text: "Invalid input or fixed cell", color: "red" },
        ]);
      }
    } else {
      setMessages((prev) => [
        ...prev,
        { text: "Invalid command", color: "red" },
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input.trim());
    setInput("");
  };

  return (
    <div className="terminal">
      <pre className="grid">{printGrid()}</pre>
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} style={{ color: m.color }}>
            {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <span style={{ color: "lime" }}>{"> "}</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="terminal-input"
          autoFocus
        />
      </form>
    </div>
  );
}

export default App;
