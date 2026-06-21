import { useState } from "react";
import "./App.css";

function App() {
  // total is  a derived state
  const [bill, setBill] = useState(0);
  const [tip1, setTip1] = useState(0);
  const [tip2, setTip2] = useState(0);

  function handleBill(e) {
    setBill(Number(e.target.value));
  }
  function handleTip1(e) {
    setTip1(Number(e.target.value));
  }
  function handleTip2(e) {
    setTip2(Number(e.target.value));
  }

  // error handling
  let avgTips = bill === 0 ? 0 : Number(Math.round((tip1 + tip2) / 2));
  let totalBill = bill !== 0 ? Number(Math.round(bill + avgTips)) : 0;
  return (
    <>
      <div className="bill">
        <label>What's your bill ?</label>
        <input type="number" onChange={handleBill} />
        <br />
        <label>How much are you satisfied ?</label>
        <select value={tip1} onChange={handleTip1}>
          <option value={0}>Not Happy (0%)</option>
          <option value={bill / 10}>Acceptable (10%)</option>
          <option value={bill / 4}>Nice Service (25%)</option>
          <option value={bill / 2}>Generous Tipper (50%)</option>
          <option value={((3 * bill) / 4) * 100}>Amazing (75%)</option>
          <option value={bill}>10/10 Service (100%)</option>
        </select>
        <br />
        <label>How much is your friend satisfied ?</label>
        <select value={tip2} onChange={handleTip2}>
          <option value={0}>Not Happy (0%)</option>
          <option value={bill / 10}>Acceptable (10%)</option>
          <option value={bill / 4}>Nice Service (25%)</option>
          <option value={bill / 2}>Generous Tipper (50%)</option>
          <option value={((3 * bill) / 4) * 100}>Amazing (75%)</option>
          <option value={bill}>10/10 Service (100%)</option>
        </select>

        <h2>
          You have to Pay ${bill >= 0 ? totalBill : 0} (${bill >= 0 ? bill : 0}{" "}
          + ${avgTips})
        </h2>
      </div>
    </>
  );
}

export default App;
