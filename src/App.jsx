 import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [bmi, setBmi] = useState(null);
  const [gender, setGender] = useState("female");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);
    const bmiValue = result.toFixed(2);
    setBmi(bmiValue);

    if (result < 18.5) {
      setCategory("Underweight");
      setMessage("You are underweight. Consider a balanced diet.");
    } else if (result >= 18.5 && result < 24.9) {
      setCategory("Normal");
      setMessage("Great! You have a healthy weight.");
    } else if (result >= 25 && result < 29.9) {
      setCategory("Overweight");
      setMessage("You are overweight. Stay active and eat healthy.");
    } else {
      setCategory("Obese");
      setMessage("You are obese. Please consult a healthcare professional.");
    }
  };

  return (
    <div className="bmi-container" style={{ backgroundColor: "#000328" }}>
      <h1 className="bmi-title glow-text">BMI Calculator</h1>

      <select
        className="gender-dropdown"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      >
        <option value="male">♂ Male</option>
        <option value="female">♀ Female</option>
        <option value="other">⚧ Other</option>
      </select>

      <div className="range-wrapper">
        <div className="slider-section">
          <label className="slider-label glow-text">Height</label>
          <input
            type="range"
            min="100"
            max="250"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
          />
          <p className="slider-value glow-text">{height} cm</p>
        </div>

        <div className="slider-section">
          <label className="slider-label glow-text">Weight</label>
          <input
            type="range"
            min="30"
            max="200"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
          />
          <p className="slider-value glow-text">{weight} kg</p>
        </div>
      </div>

      <button className="calculate-btn" onClick={calculateBMI}>
        CALCULATE BMI
      </button>

      {bmi && (
        <>
          <p className="bmi-result glow-text">
            Your BMI: <span>{bmi}</span>
          </p>
          <p className="bmi-category">{category}</p>
          <p className="glow-text" style={{ marginTop: "12px", fontSize: "1rem" }}>{message}</p>
        </>
      )}
    </div>
  );
};

export default App;
