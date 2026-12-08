import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const listText = useRef();

  const [activeIndex, setActiveIndex] = useState(null);
  const [winner, setWinner] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const timeoutRef = useRef(null);

  const [list, setList] = useState(() => {
    try {
      const saved = localStorage.getItem("list");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed)
        ? parsed.filter((item) => typeof item === "string")
        : [];
    } catch (error) {
      console.error("Failed to parse localStorage:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
  }, [list]);

  const addItem = () => {
    const item = listText.current.value;
    setList((prevItems) => [...prevItems, item]);
    listText.current.value = "";
  };

  const clearItems = (index) => {
    const updated = list.toSpliced(index, 1);
    setList(updated);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function chooseRandom() {
    if (spinning) return;

    const n = list.length;
    const start = activeIndex ?? 0;
    const winnerIndex = Math.floor(Math.random() * n);
    const laps = 5 + Math.floor(Math.random() * 4); // full passes before stopping

    // Guarantees (start + totalSteps) % n === winnerIndex
    const totalSteps = laps * n + ((winnerIndex - start + n) % n);

    let step = 0;
    setSpinning(true);
    setWinner(null);

    function tick() {
      step++;
      setActiveIndex((start + step) % n);

      if (step >= totalSteps) {
        setSpinning(false);
        setWinner(winnerIndex);
        return;
      }

      // Ease-out: fast at first, much slower at the end
      const progress = step / totalSteps; // 0 → 1
      const delay = 50 + 400 * progress ** 5; // 50ms → 450ms
      timeoutRef.current = setTimeout(tick, delay);
    }

    timeoutRef.current = setTimeout(tick, 50);
  }

  return (
    <>
      <div className="main-page">
        <div className="top">
          <div className="page-header">Activities</div>
          <div className="items-list-count">{`Items on list: ${list.length}`}</div>
          <div>
            <div className="add-item-bar">
              <input
                className="add-item-input"
                type="text"
                placeholder="Add item"
                ref={listText}
              ></input>
              <button onClick={addItem} className="add-item-button">
                +
              </button>
            </div>
          </div>
        </div>
        <div className="middle">
          {list.map((item, index) => (
            <div
              className={`list-item ${index === activeIndex ? "list-item-selected" : ""} ${index === winner ? "list-item-winner" : ""}`}
              key={`item${index}`}
            >
              <div>{item}</div>
              <div className="delete-button" onClick={() => clearItems(index)}>
                X
              </div>
            </div>
          ))}
          {list.length === 0 && <div>Nothing on list</div>}
        </div>
        <div className="bottom">
          <button className="choose-button" onClick={chooseRandom}>
            Pick
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
