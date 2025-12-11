import React, { useEffect, useState } from "react";
import { getTexts, postSessionStats } from "../api.js";
import KoreanKeyboard from "../components/KoreanKeyboard.js";

export default function TypingPractice() {
  const [target, setTarget] = useState("");
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadNewText();
  }, []);

  const loadNewText = async () => {
    const res = await getTexts();
    const list = res.data;
    const random = list[Math.floor(Math.random() * list.length)];
    setTarget(random.content);
    setTyped("");
    setStats(null);
    setStartTime(null);
  };

  const handleTyping = (e) => {
    if (!startTime) setStartTime(Date.now());
    setTyped(e.target.value);
  };

  const calculateStats = () => {
    const correct = typed.split("").filter((c, i) => c === target[i]).length;
    const total = typed.length;
    const mistakes = total - correct;
    const accuracy = total ? ((correct / total) * 100).toFixed(2) : 0;

    const timeMin = (Date.now() - startTime) / (1000 * 60);
    const wpm = ((correct / 5) / timeMin).toFixed(2);

    const result = { correct, mistakes, accuracy, wpm };
    setStats(result);

    postSessionStats(result);
  };

  const addChar = (ch) => setTyped((t) => t + ch);

  return (
    <div className="container">
      <h2>Korean Typing Practice</h2>

      <p><b>Target:</b> {target}</p>

      <textarea
        rows="4"
        value={typed}
        onChange={handleTyping}
        placeholder="Type here..."
      />

      <KoreanKeyboard onClickKey={addChar} />

      <button onClick={calculateStats}>Finish</button>

      {stats && (
        <div className="stats">
          <h3>Results</h3>
          <p>Correct: {stats.correct}</p>
          <p>Mistakes: {stats.mistakes}</p>
          <p>Accuracy: {stats.accuracy}%</p>
          <p>WPM: {stats.wpm}</p>
        </div>
      )}
    </div>
  );
}
