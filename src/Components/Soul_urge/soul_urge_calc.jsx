// import { useState } from "react";
// import MarkdownRenderer from "../MarkdownRenderer";
// import "../../style/Soul_urge/Soul_urge_calc.css";

// function SoulUrge_calc() {
//   const [name, setName] = useState("");
//   const [soulUrge, setSoulUrge] = useState("--");
//   const [meaning, setMeaning] = useState("");
//   const [details, setDetails] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const vowelValues = {
//     A: 1,
//     E: 5,
//     I: 9,
//     O: 6,
//     U: 3,
//   };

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

// const API_BASE =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000"
//     : "https://mcn3nq07-5000.inc1.devtunnels.ms";



// const askAI = (name, soulUrge) => {
//   console.log("🟣 Soul Urge API HIT");
// console.log("Name:", name);
// console.log("SoulUrge:", soulUrge);

//   setDetails("");
//   setIsLoading(true);

//   const url = `${API_BASE}/api/soulurge-stream?name=${encodeURIComponent(
//     name
//   )}&soulUrge=${soulUrge}`;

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


//   const calculateSoulUrge = () => {
//     if (!name.trim()) return;

//     let total = 0;
//     name.toUpperCase().split("").forEach((ch) => {
//       if (vowelValues[ch]) total += vowelValues[ch];
//     });

//     let result = total;
//     while (result > 9 && ![11, 22, 33].includes(result)) {
//       result = reduce(result);
//     }

//     const meanings = {
//       1: "Desire for independence and leadership",
//       2: "Desire for harmony and emotional balance",
//       3: "Desire for self-expression and joy",
//       4: "Desire for stability and security",
//       5: "Desire for freedom and adventure",
//       6: "Desire for love, care, and responsibility",
//       7: "Desire for wisdom and inner truth",
//       8: "Desire for success and recognition",
//       9: "Desire to serve humanity",
//       11: "Spiritual insight and intuition",
//       22: "Inner drive to build something meaningful",
//       33: "Deep desire to heal and uplift others",
//     };

//     setSoulUrge(result);
//     setMeaning(meanings[result]);
//     askAI(name, result);
//   };

//   return (
//     <>
//       <div className="soulurge-container">
//         {/* LEFT – CALCULATOR */}
//         <div className="soulurge-calc">
//           <div className="soulurge-calculator-box">
//             <h1>Soul Urge Number Calculator</h1>

//             <div className="soulurge-input-group">
//               <label>Enter Your First Name</label>
//               <input
//                 type="text"
//                 className="soulurge-input"
//                 placeholder="Your First name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </div>

//             <button
//               className="soulurge-calc-btn"
//               onClick={calculateSoulUrge}
//             >
//               Calculate Soul Urge Number
//             </button>

//             <div className="soulurge-result">
//               <div className="soulurge-result-label">
//                 Your Soul Urge Number
//               </div>
//               <div className="soulurge-number">{soulUrge}</div>
//               <div
//                 className={`soulurge-meaning ${
//                   meaning ? "show" : ""
//                 }`}
//               >
//                 {meaning}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT – AI CONCLUSION */}
//         <div className="soulurge-ai-output">
//           {isLoading && (
//             <div className="soulurge-ai-loader">
//               <div className="soulurge-ring"></div>
//               <div className="soulurge-dots">
//                 <span></span>
//                 <span></span>
//                 <span></span>
//               </div>
//               <p>Reading your inner desires...</p>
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

// export default SoulUrge_calc;

import { useState } from "react";
import MarkdownRenderer from "../MarkdownRenderer";
import "../../style/Soul_urge/Soul_urge_calc.css";
import { streamAI, API_BASE } from "../../utils/streamAI";

function SoulUrge_calc() {
  const [name, setName] = useState("");
  const [soulUrge, setSoulUrge] = useState("--");
  const [meaning, setMeaning] = useState("");
  const [details, setDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const vowelValues = {
    A: 1,
    E: 5,
    I: 9,
    O: 6,
    U: 3,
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

  const calculateSoulUrge = () => {
    if (!name.trim()) return;

    let total = 0;
    name.toUpperCase().split("").forEach((ch) => {
      if (vowelValues[ch]) total += vowelValues[ch];
    });

    let result = total;
    while (result > 9 && ![11, 22, 33].includes(result)) {
      result = reduce(result);
    }

    const meanings = {
      1: "Desire for independence and leadership",
      2: "Desire for harmony and emotional balance",
      3: "Desire for self-expression and joy",
      4: "Desire for stability and security",
      5: "Desire for freedom and adventure",
      6: "Desire for love, care, and responsibility",
      7: "Desire for wisdom and inner truth",
      8: "Desire for success and recognition",
      9: "Desire to serve humanity",
      11: "Spiritual insight and intuition",
      22: "Inner drive to build something meaningful",
      33: "Deep desire to heal and uplift others",
    };

    setSoulUrge(result);
    setMeaning(meanings[result]);

    streamAI(
      `${API_BASE}/api/soulurge-stream?name=${encodeURIComponent(
        name
      )}&soulUrge=${result}`,
      setDetails,
      setIsLoading
    );
  };

  return (
    <>
      <div className="soulurge-container">
        <div className="soulurge-calc">
          <div className="soulurge-calculator-box">
            <h1>Soul Urge Number Calculator</h1>

            <div className="soulurge-input-group">
              <label>Enter Your First Name</label>
              <input
                type="text"
                className="soulurge-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <button
              className="soulurge-calc-btn"
              onClick={calculateSoulUrge}
            >
              Calculate Soul Urge Number
            </button>

            <div className="soulurge-result">
              <div className="soulurge-result-label">
                Your Soul Urge Number
              </div>
              <div className="soulurge-number">{soulUrge}</div>
              <div className={`soulurge-meaning ${meaning ? "show" : ""}`}>
                {meaning}
              </div>
            </div>
          </div>
        </div>

        <div className="soulurge-ai-output">
          {isLoading && (
            <div className="soulurge-ai-loader">
              <div className="soulurge-ring"></div>
              <div className="soulurge-dots">
                <span></span><span></span><span></span>
              </div>
              <p>Reading your inner desires...</p>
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

export default SoulUrge_calc;
