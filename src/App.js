import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="header">Welcome to My Dream Project</h1>
      <h2 className="subHeader">Your Personal Productivity Companion</h2>

      <p className="paragraph">
        This is the landing page for my new project — a tool designed to help
        users stay organized, motivated, and focused every day.
      </p>

      <h3>Features (Coming Soon!)</h3>
      <ul className="featureList">
        <li>Daily task planning</li>
        <li>Goal tracking</li>
        <li>Progress insights</li>
        <li>Simple and clean user interface</li>
      </ul>

      <p className="paragraph">Stay tuned! More features will be added as the project grows.</p>
    </div>
  );
}

export default App;
