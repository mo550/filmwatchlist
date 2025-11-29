import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css';
// import StarRating from "./StarRating";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating
      maxRating={5}
      color="red"
      className="test"
      messages={["Terrible", "Good", "Great", "Amazing", "Fantastic"]}
    /> */}
  </React.StrictMode>
);
