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

  return (
    <>
      <div className="bill">
        <label>What's your bill ?</label>
        <input type="number" onChange={handleBill} />
        <br />
        <label>How much are you satisfied ?</label>
        <select value={tip1} onChange={handleTip1}>
          <option value={(0 / bill) * 100}>Not Happy (0%)</option>
          <option value={(10 / bill) * 100}>Acceptable (10%)</option>
          <option value={(25 / bill) * 100}>Nice Service (25%)</option>
          <option value={(50 / bill) * 100}>Generous Tipper (50%)</option>
          <option value={(75 / bill) * 100}>Amazing (75%)</option>
          <option value={bill}>10/10 Service (100%)</option>
        </select>
        <br />
        <label>How much is your friend satisfied ?</label>
        <select value={tip2} onChange={handleTip2}>
          <option value={(0 / bill) * 100}>Not Happy (0%)</option>
          <option value={(10 / bill) * 100}>Acceptable (10%)</option>
          <option value={(25 / bill) * 100}>Nice Service (25%)</option>
          <option value={(50 / bill) * 100}>Generous Tipper (50%)</option>
          <option value={(75 / bill) * 100}>Amazing (75%)</option>
          <option value={bill}>10/10 Service (100%)</option>
        </select>

        <h2>
          You have to Pay ${Math.round(bill + (tip1 + tip2) / 2)} (${bill} + $
          {(tip1 + tip2) / 2})
        </h2>
      </div>
    </>
  );
}

export default App;
