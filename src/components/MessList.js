// src/components/MessList.js
import React from "react";
import MessCard from "./MessCard"; // ✅ Make sure the path is correct
import "./MessList.css"; // optional styling

function MessList({ messes }) {
  return (
    <div className="mess-list">
      {messes.map((mess) => (
        <MessCard key={mess.id} mess={mess} />
      ))}
    </div>
  );
}

export default MessList;
