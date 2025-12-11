import React from "react";

export default function KoreanKeyboard({ onClickKey }) {
  const keys = [
    "ㅂ","ㅈ","ㄷ","ㄱ","ㅅ","ㅛ","ㅕ","ㅑ","ㅐ","ㅔ",
    "ㅁ","ㄴ","ㅇ","ㄹ","ㅎ","ㅗ","ㅓ","ㅏ","ㅣ",
    "ㅋ","ㅌ","ㅊ","ㅍ","ㅠ","ㅜ","ㅡ"
  ];

  return (
    <div className="keyboard">
      {keys.map((k) => (
        <button key={k} onClick={() => onClickKey(k)}>
          {k}
        </button>
      ))}
    </div>
  );
}
