import { useState } from "react";

function App() {

  const [board, setBoard] = useState(
    Array(9).fill(null)
  );

  const [message, setMessage] = useState("");

  const handleClick = async (index) => {

    if (board[index]) return;

    let newBoard = [...board];

    newBoard[index] = "X";

    setBoard(newBoard);

    const response = await fetch(
      "http://localhost:5000/ai-move",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          board: newBoard
        })
      }
    );

    const data = await response.json();

    if (data.move !== null) {
      newBoard[data.move] = "O";
    }

    setBoard([...newBoard]);

    setMessage(data.explanation);
  };

  return (

    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

      <h1 className="text-5xl font-bold mb-10">
        MindBoardAI
      </h1>

      <div className="grid grid-cols-3 gap-2">

        {board.map((cell, index) => (

          <button
            key={index}
            onClick={() => handleClick(index)}
            className="w-28 h-28 bg-zinc-800 text-4xl rounded-xl"
          >
            {cell}
          </button>

        ))}

      </div>

      <p className="mt-8 text-xl">
        {message}
      </p>

    </div>
  );
}

export default App;