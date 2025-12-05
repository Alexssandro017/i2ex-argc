import { useState } from "react";
import ImcController from "./modules/imc/imc.controller";
import "./index.css";

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    if (weight === "" || height === "") {
      alert("Por favor ingresa peso y altura");
      return;
    }

    const response = await ImcController.calculateImc(Number(weight), Number(height));

    if (response && response.data !== undefined && response.status === "success") {
      setResult(response.data);
    } else {
      setResult("Error en el cálculo");
    }
  };

  return (
    <div>
      <nav className="navbar">
        <span className="navbar-title">Alex</span>
      </nav>

      <div className="container">
        <h2>Calculadora de IMC</h2>

        <div className="form-group">
          <label>Peso (kg):</label>
          <input type="number" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Altura (m):</label>
          <input type="number" step="0.01" value={height} onChange={e => setHeight(e.target.value)} />
        </div>

        <button className="btn" onClick={handleCalculate}>Calcular IMC</button>

        {result !== null && (
          <div className="result">
            IMC: <strong>{result}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
