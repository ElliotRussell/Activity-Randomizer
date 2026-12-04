import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const listText = useRef();
  const [chosen, setChosen] = useState();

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

  const clearItems = () => {
    setList([]);
    localStorage.removeItem("list");
  };

  const chooseRandom = () => {
    setChosen();
    //get lenght
    //choose random from lenght
    const randomindex = Math.floor(Math.random() * list.length);
    //set class of chosen index
    setChosen(randomindex);
  };

  return (
    <>
      <div className="main-page">
        <div className="top">
          <div className="page-header" onClick={clearItems}>
            Activities
          </div>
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
              className={`list-item ${index === chosen ? "list-item-selected" : ""}`}
              key={`item${index}`}
            >
              {item}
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
