
export default function Scores({score}){
    return (
        <div className="scores">
            <div>
                <h3>Player : {score.player}</h3>
            </div>
            <div>
                <h3>Computer : {score.computer}</h3>
            </div>
        </div>
    )
}