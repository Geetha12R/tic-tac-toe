import { useState } from "react";

export default function Player({initialName,symbol, isActive, onNameChange}){
    const [isEditable, setIsEditable] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);
    function handleEdit(){
        setIsEditable(edit=> !edit);
        onNameChange(playerName);
    }
    function handleChange(e){
        setPlayerName(e.target.value)
    }

    return <li className={isActive? 'active': undefined}>
            <span className="player">
            {!isEditable ? <span className="player-name">{playerName}</span>
            :<input type="text" defaultValue={playerName} onChange={handleChange}/>}
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEdit}>{!isEditable?`Edit`:`Save`}</button>
          </li>
}