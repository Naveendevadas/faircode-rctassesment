
export default function Players({ select }) {
    return (
        <div className="player">
            <div>Player</div>
            <div className="button">
                <button onClick={() => select("Rock")}>Rock</button>
                <button onClick={() => select("Paper")}>Paper</button>
                <button onClick={() => select("Scissors")}>Scissors</button>
            </div>
        </div>

    )
}