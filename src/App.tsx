

import {  useState } from "react";
import "./App.css";
import Dice from "./assets/images/icon-dice.svg";
import DividerDesktop from "./assets/images/pattern-divider-desktop.svg";

import type {  Advice } from "./api/advice";
import { getAdvice } from "./api/advice";


function App() {
  const [advice, setAdvice] = useState<Advice | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvice = async () => {
    try {
      setError(null);

      const data = await getAdvice();
     
      setAdvice(data);
    } catch {
      setError("No advice was generated");
      setAdvice(null);
    }
  };

  // useEffect (()=> {
  //   fetchAdvice();
  // }, [])
  
  return (
    <>
      <h1 className="title">Advice Generator App</h1>
      <p className="instruction">
        Click the dice below to get a piece of advice!
      </p>
      <main className="main-container">
        <div>
          {advice ? (
            <>
              <p className="advice-num">ADVICE #{advice.id}</p>
              <p className="advice">{advice.advice}</p>
            </>
          ) : error &&  (
            <p className="advice">{error}</p>
          )}
          <div>
            <img src={DividerDesktop} alt="" className="divider" />
          </div>

          <div className="dice-container" onClick={fetchAdvice}>
            <img src={Dice} alt="Get Advice" className="dice" />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
