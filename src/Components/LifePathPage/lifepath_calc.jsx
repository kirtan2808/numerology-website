// import { useState, useEffect } from "react";
// import MarkdownRenderer from "../MarkdownRenderer";
// import "../../style/LifePathPage/Lifepath_calc.css";

// function Lifepath_calc() {
//   const [birthDate, setBirthDate] = useState("");
//   const [lifePath, setLifePath] = useState("--");
//   const [meaning, setMeaning] = useState("");
//   const [details, setDetails] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     const d = new Date();
//     d.setFullYear(d.getFullYear() - 30);
//     setBirthDate(d.toISOString().split("T")[0]);
//   }, []);

//   const reduce = (num) => {
//     let sum = 0;
//     while (num > 0) {
//       sum += num % 10;
//       num = Math.floor(num / 10);
//     }
//     return sum;
//   };

//   // 🔥 STREAMING AI CALL (FIXED)
// const API_BASE =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000"
//     : "https://mcn3nq07-5000.inc1.devtunnels.ms";



// const askAI = (date, result) => {

//   console.log("🟢 LifePath API HIT");
// console.log("Birthdate:", date);
// console.log("LifePath:", result);

//   setDetails("");
//   setIsLoading(true);

//   const url = `${API_BASE}/api/chat-stream?birthdate=${encodeURIComponent(
//     date
//   )}&lifePath=${result}`;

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



//   const calculateLifePath = () => {
//     const date = new Date(birthDate);
//     const day = date.getDate();
//     const month = date.getMonth() + 1;
//     const year = date.getFullYear();

//     const d = reduce(day);
//     const m = reduce(month);
//     const y = reduce(year);

//     let result = d + m + y;
//     while (result > 9 && ![11, 22, 33].includes(result)) {
//       result = reduce(result);
//     }

//     const meanings = {
//       1: "Leader",
//       2: "Peacemaker",
//       3: "Communicator",
//       4: "Builder",
//       5: "Adventurer",
//       6: "Nurturer",
//       7: "Seeker",
//       8: "Achiever",
//       9: "Humanitarian",
//       11: "Master Intuitive",
//       22: "Master Builder",
//       33: "Master Teacher",
//     };

//     setLifePath(result);
//     setMeaning(meanings[result]);

//     askAI(birthDate, result);
//   };

//   return (
//     <>
//       <div className="Lifepath-container">
//         {/* LEFT */}
//         <div className="calc">
//           <div className="calculator-container">
//             <h1>Life Path Number Calculator</h1>

//             <div className="input-group">
//               <label>Enter Your Birth Date</label>
//               <input
//                 type="date"
//                 className="date-input"
//                 value={birthDate}
//                 onChange={(e) => setBirthDate(e.target.value)}
//               />
//             </div>

//             <button className="calculate-btn" onClick={calculateLifePath}>
//               Calculate
//             </button>

//             <div className="result-section">
//               <div className="result-label">Your Life Path Number</div>
//               <div className="life-path-number">{lifePath}</div>
//               <div className={`meaning-text ${meaning ? "show" : ""}`}>
//                 {meaning}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT */}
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

//       {/* FORMULA */}
//       <div className="lp-explain">
//         <div className="lp-box">
//           <h3>Life Path Formula</h3>
//           <p>
//             Reduce Day + Reduce Month + Reduce Year <br />
//             Keep reducing until a single digit or Master Number (11, 22, 33)
//           </p>
//         </div>

//         <div className="lp-box">
//           <h3>Example</h3>
//           <p>
//             Date: <b>15-08-1996</b>
//             <br />
//             1+5 = 6, 0+8 = 8, 1+9+9+6 = 25 → 2+5 = 7
//             <br />6 + 8 + 7 = 21 → 2+1 = <b>3</b>
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Lifepath_calc;

import { useState, useEffect } from "react";
import MarkdownRenderer from "../MarkdownRenderer";
import "../../style/LifePathPage/Lifepath_calc.css";
import { streamAI, API_BASE } from "../../utils/streamAI";

function Lifepath_calc() {
  const [birthDate, setBirthDate] = useState("");
  const [lifePath, setLifePath] = useState("--");
  const [meaning, setMeaning] = useState("");
  const [details, setDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 30);
    setBirthDate(d.toISOString().split("T")[0]);
  }, []);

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

  const calculateLifePath = () => {
    const date = new Date(birthDate);
    const d = reduce(date.getDate());
    const m = reduce(date.getMonth() + 1);
    const y = reduce(date.getFullYear());

    let result = d + m + y;
    while (result > 9 && ![11, 22, 33].includes(result)) {
      result = reduce(result);
    }

    const meanings = {
      1: "Leader",
      2: "Peacemaker",
      3: "Communicator",
      4: "Builder",
      5: "Adventurer",
      6: "Nurturer",
      7: "Seeker",
      8: "Achiever",
      9: "Humanitarian",
      11: "Master Intuitive",
      22: "Master Builder",
      33: "Master Teacher",
    };

    setLifePath(result);
    setMeaning(meanings[result]);

    streamAI(
      `${API_BASE}/api/chat-stream?birthdate=${birthDate}&lifePath=${result}`,
      setDetails,
      setIsLoading
    );
  };

  return (
    <>
      <div className="Lifepath-container">
        <div className="calc">
          <div className="calculator-container">
            <h1>Life Path Number Calculator</h1>

            <div className="input-group">
              <label>Enter Your Birth Date</label>
              <input
                type="date"
                className="date-input"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <button className="calculate-btn" onClick={calculateLifePath}>
              Calculate
            </button>

            <div className="result-section">
              <div className="result-label">Your Life Path Number</div>
              <div className="life-path-number">{lifePath}</div>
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

export default Lifepath_calc;
