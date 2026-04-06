export default function Results({ playerChoice, computerChoice, result }) {
 if (!playerChoice)
  return null
  return (
    <div className="result">
      <p>Player Choice: <strong>{playerChoice}</strong></p>
      <p>Computer Choice: <strong>{computerChoice}</strong></p>
      <h3>{result}</h3>  
    </div>
  );
}
