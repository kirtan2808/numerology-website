// import { useState } from "react";
// import MarkdownRenderer from "../MarkdownRenderer";
// import "../../style/DestinyNo/destiny_calc.css";

// function Destiny_calc() {
//   const [name, setName] = useState("");
//   const [destiny, setDestiny] = useState("--");
//   const [meaning, setMeaning] = useState("");
//   const [details, setDetails] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const letterValues = {
//     A: 1, J: 1, S: 1,
//     B: 2, K: 2, T: 2,
//     C: 3, L: 3, U: 3,
//     D: 4, M: 4, V: 4,
//     E: 5, N: 5, W: 5,
//     F: 6, O: 6, X: 6,
//     G: 7, P: 7, Y: 7,
//     H: 8, Q: 8, Z: 8,
//     I: 9, R: 9
//   };


// const API_BASE =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000"
//     : "https://mcn3nq07-5000.inc1.devtunnels.ms";



//   // ✅ SSE via EventSource (CORRECT WAY)
// const askAI = (name, destiny) => {
//   console.log("🟠 Destiny API HIT");
// console.log("Name:", name);
// console.log("Destiny:", destiny);

//   setDetails("");
//   setIsLoading(true);

//   const url = `${API_BASE}/api/destiny-stream?name=${encodeURIComponent(
//   name
// )}&destiny=${destiny}`;


//   const es = new EventSource(url);

//   es.onmessage = (event) => {
//     setDetails((prev) => prev + event.data);
//   };

//   es.addEventListener("end", () => {
//     es.close();
//     setIsLoading(false);
//   });

//   es.onerror = (err) => {
//     console.error("SSE ERROR", err);
//     es.close();
//     setIsLoading(false);
//   };
// };

//   const reduce = (num) => {
//     let sum = 0;
//     while (num > 0) {
//       sum += num % 10;
//       num = Math.floor(num / 10);
//     }
//     return sum;
//   };

//   const calculateDestiny = () => {
//     if (!name.trim()) return;

//     let total = 0;
//     name.toUpperCase().split("").forEach(ch => {
//       if (letterValues[ch]) total += letterValues[ch];
//     });

//     let result = total;
//     while (result > 9 && ![11, 22, 33].includes(result)) {
//       result = reduce(result);
//     }

//     const meanings = {
//       1: "Leader – Independent and confident",
//       2: "Diplomat – Peaceful and cooperative",
//       3: "Creator – Expressive and joyful",
//       4: "Builder – Practical and disciplined",
//       5: "Explorer – Freedom loving and adaptable",
//       6: "Caretaker – Responsible and loving",
//       7: "Thinker – Spiritual and analytical",
//       8: "Achiever – Powerful and ambitious",
//       9: "Humanitarian – Compassionate and giving",
//       11: "Master Intuitive – Visionary and inspirational",
//       22: "Master Builder – Practical visionary",
//       33: "Master Teacher – Spiritual healer"
//     };

//     setDestiny(result);
//     setMeaning(meanings[result]);

//     askAI(name, result);
//   };

//   return (
//     <>
//       <div className="Destiny-container">
//         <div className="calc">
//           <div className="calculator-container">
//             <h1>Destiny Number Calculator</h1>

//             <div className="input-group">
//               <label>Enter First Name</label>
//               <input
//                 type="text"
//                 className="date-input"
//                 placeholder="Your First name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </div>

//             <button className="calculate-btn" onClick={calculateDestiny}>
//               Calculate Destiny Number
//             </button>

//             <div className="result-section">
//               <div className="result-label">Your Destiny Number</div>
//               <div className="life-path-number">{destiny}</div>
//               <div className={`meaning-text ${meaning ? "show" : ""}`}>
//                 {meaning}
//               </div>
//             </div>
//           </div>
//         </div>

//        <div className="destiny-explain-ai"> {isLoading && ( <div className="ai-loader"> <div className="ai-ring"></div> <div className="ai-dots"> <span></span> <span></span> <span></span> </div> <p>Reading your Life Path energy...</p> </div> )} {!isLoading && details && ( <MarkdownRenderer content={details} /> )}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Destiny_calc;
import { useState } from "react";
import MarkdownRenderer from "../MarkdownRenderer";
import "../../style/DestinyNo/destiny_calc.css";
import { streamAI, API_BASE } from "../../utils/streamAI";

function Destiny_calc() {
  const [name, setName] = useState("");
  const [destiny, setDestiny] = useState("--");
  const [meaning, setMeaning] = useState("");
  const [details, setDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const letterValues = {
    A: 1, J: 1, S: 1,
    B: 2, K: 2, T: 2,
    C: 3, L: 3, U: 3,
    D: 4, M: 4, V: 4,
    E: 5, N: 5, W: 5,
    F: 6, O: 6, X: 6,
    G: 7, P: 7, Y: 7,
    H: 8, Q: 8, Z: 8,
    I: 9, R: 9,
  };

  const reduce = (num) => {
    let sum = 0;
    while (num > 9) {
      sum = 0;
      while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
      }
      num = sum;
    }
    return num;
  };

  const calculateDestiny = () => {
    if (!name.trim()) return;

    let total = 0;
    name.toUpperCase().split("").forEach((ch) => {
      if (letterValues[ch]) total += letterValues[ch];
    });

    let result = total;
    while (result > 9 && ![11, 22, 33].includes(result)) {
      result = reduce(result);
    }

    const meanings = {
      1: "Leader – Independent and confident",
      2: "Diplomat – Peaceful and cooperative",
      3: "Creator – Expressive and joyful",
      4: "Builder – Practical and disciplined",
      5: "Explorer – Freedom loving and adaptable",
      6: "Caretaker – Responsible and loving",
      7: "Thinker – Spiritual and analytical",
      8: "Achiever – Powerful and ambitious",
      9: "Humanitarian – Compassionate and giving",
      11: "Master Intuitive – Visionary and inspirational",
      22: "Master Builder – Practical visionary",
      33: "Master Teacher – Spiritual healer",
    };

    setDestiny(result);
    setMeaning(meanings[result]);

    streamAI(
      `${API_BASE}/api/destiny-stream?name=${encodeURIComponent(
        name
      )}&destiny=${result}`,
      setDetails,
      setIsLoading
    );
  };

  return (
    <>
      <div className="Destiny-container">
        <div className="calc">
          <div className="calculator-container">
            <h1>Destiny Number Calculator</h1>

            <div className="input-group">
              <label>Enter First Name</label>
              <input
                type="text"
                className="date-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <button className="calculate-btn" onClick={calculateDestiny}>
              Calculate Destiny Number
            </button>

            <div className="result-section">
              <div className="result-label">Your Destiny Number</div>
              <div className="life-path-number">{destiny}</div>
              <div className={`meaning-text ${meaning ? "show" : ""}`}>
                {meaning}
              </div>
            </div>
          </div>
        </div>

        <div className="destiny-explain-ai">
          {isLoading && (
            <div className="ai-loader">
              <div className="ai-ring"></div>
              <div className="ai-dots">
                <span></span><span></span><span></span>
              </div>
              <p>Reading your Destiny energy...</p>
            </div>
          )}

          {!isLoading && details && (
            <MarkdownRenderer content={details} />
          )}
        </div>
      </div>
    </>
  );
}

export default Destiny_calc;
