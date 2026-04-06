import { useState } from "react";

function App() {
  const [user, setUser] = useState("");
  const [comp, setComp] = useState("");
  const [msg, setMsg] = useState("");
  const [count, setCount] = useState(0);
  const [list, setList] = useState([]);
  const [winStreak, setWinStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [playerWins, setPlayerWins] = useState(0);
  const [computerWins, setComputerWins] = useState(0);
  const [draws, setDraws] = useState(0);

  const getComputerMove = () => {
    const value = Math.random()
    if (value < 0.34) return 'rock'
    else if (value < 0.67) return 'paper'
    else return 'scissors'
  }

  function play(choice) {
    let computer = getComputerMove();
    let player = choice.toLowerCase();

    setUser(player);
    setComp(computer);

    let resultText = "";

    if (player === computer) {
      resultText = "Draw";
      setDraws((prev) => prev + 1);
    } else if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      resultText = "You Win";
      setWinStreak((prev) => {
        const nextStreak = prev + 1;
        setMaxStreak((prevMax) => Math.max(prevMax, nextStreak));
        return nextStreak;
      });
      setPlayerWins((prev) => prev + 1);
    } else {
      resultText = "Computer Wins";
      setWinStreak(0);
      setComputerWins((prev) => prev + 1);
    }

    setMsg(resultText);
    setCount(count + 1);

    let newItem = {
      p: player,
      c: computer,
      r: resultText,
    };

    setList([...list, newItem]);
  }

  function reset() {
    setUser("");
    setComp("");
    setMsg("");
    setCount(0);
    setList([]);
    setWinStreak(0);
    setMaxStreak(0);
    setPlayerWins(0);
    setComputerWins(0);
    setDraws(0);
  }

  const winnerDisplay =
    count === 0
      ? "Winner: No rounds played yet"
      : playerWins > computerWins
        ? "Winner: You are leading"
        : computerWins > playerWins
          ? "Winner: Computer is leading"
          : "Winner: Tie overall";

  const getColor = () => {
    if (msg === "You Win") return "#4CAF50";
    if (msg === "Computer Wins") return "#f44336";
    if (msg === "Draw") return "#FF9800";
    return "#333";
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", fontFamily: "Arial, sans-serif", background: "#ffffff" }}>
      <div style={{ border: "1px solid #cccccc", padding: "20px", textAlign: "center", width: "420px", backgroundColor: "#ffffff" }}>
        
        <h1 style={{ marginTop: 0, color: "#222222", marginBottom: "16px" }}>Rock Paper Scissors</h1>

        <div style={{ marginBottom: "16px" }}>
          <button onClick={() => play("rock")} style={{ margin: "4px", padding: "8px 14px", fontSize: "14px", cursor: "pointer", background: "#f2f2f2", color: "#222222", border: "1px solid #cccccc" }}>Rock</button>
          <button onClick={() => play("paper")} style={{ margin: "4px", padding: "8px 14px", fontSize: "14px", cursor: "pointer", background: "#f2f2f2", color: "#222222", border: "1px solid #cccccc" }}>Paper</button>
          <button onClick={() => play("scissors")} style={{ margin: "4px", padding: "8px 14px", fontSize: "14px", cursor: "pointer", background: "#f2f2f2", color: "#222222", border: "1px solid #cccccc" }}>Scissors</button>
        </div>

        <div style={{ border: "1px solid #e0e0e0", padding: "12px", marginBottom: "12px" }}>
          <p style={{ margin: "6px 0", fontSize: "16px" }}><strong>You:</strong> {user || "?"}</p>
          <p style={{ margin: "6px 0", fontSize: "16px" }}><strong>Computer:</strong> {comp || "?"}</p>
          <h2 style={{ margin: "10px 0 6px", color: getColor(), fontSize: "20px" }}>{msg || "Make a move"}</h2>
        </div>

        <div style={{ marginBottom: "12px", border: "1px solid #e0e0e0", padding: "10px" }}>
          <p style={{ margin: "4px 0" }}>Rounds: <strong>{count}</strong></p>
          <p style={{ margin: "4px 0" }}>Streak: <strong>{winStreak}</strong></p>
          <p style={{ margin: "4px 0" }}>Max Streak: <strong>{maxStreak}</strong></p>
          <p style={{ margin: "4px 0" }}>Score: <span style={{ color: "#4CAF50" }}>{playerWins}</span> - <span style={{ color: "#f44336" }}>{computerWins}</span> - <span style={{ color: "#FF9800" }}>{draws}</span></p>
          <h3 style={{ margin: "8px 0 0", color: "#444444", fontSize: "16px" }}>{winnerDisplay}</h3>
        </div>

        <button onClick={reset} style={{ margin: "4px", padding: "8px 14px", fontSize: "14px", cursor: "pointer", background: "#f2f2f2", color: "#222222", border: "1px solid #cccccc" }}>Reset Game</button>

        {list.length > 0 && (
          <>
            <h3 style={{ marginBottom: "5px", marginTop: "16px", fontSize: "16px" }}>History</h3>
            <ul style={{ textAlign: "left", paddingLeft: "20px", marginTop: "5px", maxHeight: "180px", overflowY: "auto", border: "1px solid #e0e0e0", paddingTop: "8px", paddingBottom: "8px" }}>
              {list.map((item, i) => (
                <li key={i} style={{ margin: "4px 0", padding: "4px", background: "#ffffff" }}>
                  {i + 1}. {item.p} vs {item.c} = <strong style={{ color: item.r === "You Win" ? "#4CAF50" : item.r === "Computer Wins" ? "#f44336" : "#FF9800" }}>{item.r}</strong>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default App;