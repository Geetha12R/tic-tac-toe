import { useState } from "react";


export default function GameBoard({board, onSelectCell}) {
    // const [gameBoard, setGameBoard]=useState(initialGB);
    // function handleSelectCell(rowIdx,colIdx){
    //     setGameBoard((prev)=>{
    //         const updatedBoard=[...prev.map((innerArray)=>[...innerArray])];
    //         updatedBoard[rowIdx][colIdx]=activeSymbol;
    //         return updatedBoard;
    //     })
    // onSelectCell();
    // }
    
  return (
    <ol id="game-board">
      {board && board.map((row, rowIdx) => (
        <li key={rowIdx}>
          <ol>
            {row.map((playerSymbol, colIdx) => (
              <li key={colIdx}>
                <button disabled={playerSymbol}
                onClick={()=>onSelectCell(rowIdx,colIdx)}>{playerSymbol}</button></li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
