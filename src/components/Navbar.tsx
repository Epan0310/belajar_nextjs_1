import React from "react";

export default function Navbar() {
  return (
    <div>
      <h1>Navbar Component</h1>
      <ul className="flex">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
      </ul>
    </div>
  );
}
