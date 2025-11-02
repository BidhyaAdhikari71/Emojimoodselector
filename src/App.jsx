
 import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const moods = [
  { emoji: "😄", text: "Happy",color: "#FFD700" },
    { emoji: "😐", text: "Neutral", color: "#87CEFA" },
  { emoji: "😢", text: "Sad",  color: "#FF6347"},
{ emoji: "😡", text: "Angry",  color: "#9370DB" },
];

function App() {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>How do you feel today?</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
        {moods.map((mood) => {
          const isSelected = selectedMood?.emoji === mood.emoji;

          return (
            <button
              key={mood.emoji}
              onClick={() => setSelectedMood(mood)}
              style={{
                fontSize: "2rem",
                padding: "15px",
                borderRadius: "12px",
                border: isSelected ? `3px solid ${mood.color}` : "1px solid #ccc",
                backgroundColor: isSelected ? mood.color : "#fff",
                cursor: "pointer",
                transition: "all 0.2s",
                transform: isSelected ? "scale(1.2)" : "scale(1)",
              }}
            >
              {mood.emoji}
            </button>
          );
        })}
      </div>

      {selectedMood && (
        <div style={{ marginTop: "30px", fontSize: "1.5rem" }}>
          You are feeling: <strong>{selectedMood.text}</strong>
        </div>
      )}
    </div>
  );
}

export default App;