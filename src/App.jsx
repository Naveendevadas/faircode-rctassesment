import { useState } from 'react';
import Players from './components/Players.jsx';
import Scores from './components/Scores.jsx';
import Results from './components/Results.jsx';
import './App.css';

const choices = ["Rock", "Paper", "Scissors"];
function getResult(player, computer) {
  if (player === computer) return "Draw";
  if (
    (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper")
  ) {
    return "you wins";
  }
  return "you lose";
}


function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ player: 0, computer: 0 });

  const handlePlayerChoice = (choice) => {
    setTimeout(() => {const randomChoice =
      choices[Math.floor(Math.random() * 3)];

    const gameResult = getResult(choice, randomChoice);

    if (gameResult === "you wins") {
      setScore(prevScore => ({ ...prevScore, player: prevScore.player + 1 }));
    } else if (gameResult === "you lose") {
      setScore(prevScore => ({ ...prevScore, computer: prevScore.computer + 1 }));
    }

    setPlayerChoice(choice);
    setComputerChoice(randomChoice);
    setResult(gameResult);
    },300 )
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setScore({ player: 0, computer: 0 });
  };

  return (
    <>
    <div className='head'>Rock Paper Scissors</div>
    <div  className='dom'>
      <Results
        playerChoice={playerChoice}
        computerChoice={computerChoice}
        result={result}
      />
      <Players select={handlePlayerChoice} />
      <Scores score={score} />
      <button onClick={resetGame}>Reset Game</button>
    </div>
    </>
  );
}

export default App;
