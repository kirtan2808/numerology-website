// import { useState } from "react";
// import MarkdownRenderer from "../MarkdownRenderer";
// import "../../style/Mulank/mulank_calc.css";

// function Mulank_calc() {
//   const [birthDate, setBirthDate] = useState("");
//   const [mulank, setMulank] = useState("--");
//   const [meaning, setMeaning] = useState("");
//   const [details, setDetails] = useState("");
//   const [isLoading, setIsLoading] = useState(false);


// const API_BASE =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000"
//     : "https://mcn3nq07-5000.inc1.devtunnels.ms";



// const askAI = (birthDate, mulank) => {
//   console.log("🔵 Mulank API HIT");
// console.log("Birthdate:", birthDate);
// console.log("Mulank:", mulank);
// console.log("API URL:", `${API_BASE}/api/mulank-stream`);

//   setDetails("");
//   setIsLoading(true);

//   const url = `${API_BASE}/api/mulank-stream?birthdate=${encodeURIComponent(
//     birthDate
//   )}&mulank=${mulank}`;

//   const es = new EventSource(url);

//   es.onmessage = (event) => {
//     setDetails((prev) => prev + event.data);
//   };

//   es.addEventListener("end", () => {
//     es.close();
//     setIsLoading(false);
//   });

//   es.onerror = () => {
//     es.close();
//     setIsLoading(false);
//   };
// };



//   const reduce = (num) => {
//     let sum = 0;
//     while (num > 9) {
//       sum = 0;
//       while (num > 0) {
//         sum += num % 10;
//         num = Math.floor(num / 10);
//       }
//       num = sum;
//     }
//     return num;
//   };

//   const calculateMulank = () => {
//     if (!birthDate) return;

//     const date = new Date(birthDate);
//     const day = date.getDate(); // ⚠️ ONLY DAY
//     const result = day > 9 ? reduce(day) : day;

//     const meanings = {
//       1: "Leader, independent, confident",
//       2: "Sensitive, cooperative, emotional",
//       3: "Creative, expressive, joyful",
//       4: "Practical, disciplined, hardworking",
//       5: "Adventurous, flexible, energetic",
//       6: "Caring, responsible, family-oriented",
//       7: "Analytical, spiritual, introverted",
//       8: "Ambitious, powerful, authoritative",
//       9: "Compassionate, humanitarian, generous"
//     };

//     setMulank(result);
//     setMeaning(meanings[result]);
//     askAI(birthDate, result);

//   };

//   return (
//     <>
//       <div className="Mulank-container">

//         {/* LEFT – CALCULATOR */}
//         <div className="calc">
//           <div className="calculator-container">
//             <h1>Mulank Number Calculator</h1>

//             <div className="input-group">
//               <label>Select Your Birth Date</label>
//               <input
//                 type="date"
//                 className="date-input"
//                 value={birthDate}
//                 onChange={(e) => setBirthDate(e.target.value)}
//               />
//             </div>

//             <button className="calculate-btn" onClick={calculateMulank}>
//               Calculate Mulank Number
//             </button>

//             <div className="result-section">
//               <div className="result-label">Your Mulank Number</div>
//               <div className="life-path-number">{mulank}</div>
//               <div className={`meaning-text ${meaning ? "show" : ""}`}>
//                 {meaning}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT – CONCLUSION */}
//         <div className="lp-explain-ai">
//           {isLoading && (
//             <div className="ai-loader">
//               <div className="ai-ring"></div>
//               <div className="ai-dots">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </div>
//               <p>Reading your Life Path energy...</p>
//             </div>
//           )}

//           {!isLoading && details && (
//             <MarkdownRenderer content={details} />
//           )}
//         </div>


//       </div>
//     </>
//   );
// }

// export default Mulank_calc;

import { useState } from "react";
import MarkdownRenderer from "../MarkdownRenderer";
import "../../style/Mulank/mulank_calc.css";
import { streamAI, API_BASE } from "../../utils/streamAI";

function Mulank_calc() {
  const [birthDate, setBirthDate] = useState("");
  const [mulank, setMulank] = useState("--");
  const [meaning, setMeaning] = useState("");
  const [details, setDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  const calculateMulank = () => {
    if (!birthDate) return;

    const date = new Date(birthDate);
    const day = date.getDate();
    const result = day > 9 ? reduce(day) : day;

    const meanings = {
      1: "Leader, independent, confident",
      2: "Sensitive, cooperative, emotional",
      3: "Creative, expressive, joyful",
      4: "Practical, disciplined, hardworking",
      5: "Adventurous, flexible, energetic",
      6: "Caring, responsible, family-oriented",
      7: "Analytical, spiritual, introverted",
      8: "Ambitious, powerful, authoritative",
      9: "Compassionate, humanitarian, generous",
    };

    setMulank(result);
    setMeaning(meanings[result]);

    streamAI(
      `${API_BASE}/api/mulank-stream?birthdate=${birthDate}&mulank=${result}`,
      setDetails,
      setIsLoading
    );
  };

  return (
    <>
      <div className="Mulank-container">
        <div className="calc">
          <div className="calculator-container">
            <h1>Mulank Number Calculator</h1>

            <div className="input-group">
              <label>Select Your Birth Date</label>
              <input
                type="date"
                className="date-input"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <button className="calculate-btn" onClick={calculateMulank}>
              Calculate Mulank Number
            </button>

            <div className="result-section">
              <div className="result-label">Your Mulank Number</div>
              <div className="life-path-number">{mulank}</div>
              <div className={`meaning-text ${meaning ? "show" : ""}`}>
                {meaning}
              </div>
            </div>
          </div>
        </div>

        <div className="lp-explain-ai">
          {isLoading && (
            <div className="ai-loader">
              <div className="ai-ring"></div>
              <div className="ai-dots">
                <span></span><span></span><span></span>
              </div>
              <p>Reading your Life Path energy...</p>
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

export default Mulank_calc;
