import { useState } from "react";

import "./App.css";

function App() {
  return (
    <>
      <div className="main-page">
        <div className="top">
          <div className="page-header">Activities</div>
          <div className="items-list-count">Items on list</div>
          <div>
            <div className="add-item-bar">
              <input
                className="add-item-input"
                type="text"
                placeholder="Add item"
              ></input>
              <button className="add-item-button">+</button>
            </div>
          </div>
        </div>
        <div className="middle">
          <div className="list-item">List</div>
          <div className="list-item list-item-selected">Item</div>
          <div className="list-item">Template</div>
        </div>
        <div className="bottom">
          <button className="choose-button">Pick</button>
        </div>
      </div>
    </>
  );
}

export default App;
