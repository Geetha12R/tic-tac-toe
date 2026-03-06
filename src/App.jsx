import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Player from "./components/Player";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./components/GameOver";


const PLAYERS={
    X: "Player 1",
    O: "Player 2",
  }

const INITIAL_GB = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let currPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currPlayer = "O";
  }
  return currPlayer;
}

function deriveWinner(gameBoard, players) {
  let winner = null;
  for (const combination of WINNING_COMBINATIONS) {
    const firstCell = gameBoard[combination[0].row][combination[0].column];
    const secCell = gameBoard[combination[1].row][combination[1].column];
    const thirdCell = gameBoard[combination[2].row][combination[2].column];
    if (firstCell && firstCell === secCell && firstCell === thirdCell) {
      winner = players[firstCell];
      // console.log('winner ',winner)
    }
  }
  return winner;
}

function deriveGB(gameTurns) {
  let gameBoard = [...INITIAL_GB.map((arr) => [...arr])];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
}


function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActivePlayer(gameTurns);

  const gameBoard = deriveGB(gameTurns);

  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;

  function handlePlayerChange(rowIdx, colIdx) {
    setGameTurns((prevTurn) => {
      const currPlayer = deriveActivePlayer(prevTurn);
      const updatedTurns = [
        { square: { row: rowIdx, col: colIdx }, player: currPlayer },
        ...prevTurn,
      ];
      return updatedTurns;
    });
  }
  function handleNameChange(name, symbol) {
    setPlayers((prevPlayers) => {
      return {
        ...prevPlayers,
        [symbol]: name,
      };
    });
  }

  function handleReset() {
    setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName={PLAYERS.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onNameChange={(playerName) => handleNameChange(playerName, "X")}
          />
          <Player
            initialName={PLAYERS.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onNameChange={(playerName) => handleNameChange(playerName, "O")}
          />
        </ol>
        {(winner || hasDraw) && (
          <GameOver winner={winner} onReset={handleReset} />
        )}
        <GameBoard
          onSelectCell={handlePlayerChange}
          activeSymbol={activePlayer}
          board={gameBoard}
        />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
