import { useState } from "react";
import Home from "./Pages/Home.jsx";
import Profile from "./Pages/Profile.jsx";
import Button from "./components/Button.jsx";

function App() {
  const [page, setPage] = useState("home"); // "home" or "profile"

  return (
    <div className="app-shell">
      <nav className="app-nav">
        <h2 className="app-title">Reusable UI Demo</h2>
        <div>
          <Button
            label="Home"
            variant={page === "home" ? "primary" : "outline"}
            onClick={() => setPage("home")}
          />
          <Button
            label="Profile"
            variant={page === "profile" ? "primary" : "secondary"}
            onClick={() => setPage("profile")}
            style={{ marginLeft: 8 }}
          />
        </div>
      </nav>

      <main className="app-main">
        {page === "home" ? <Home /> : <Profile />}
      </main>
    </div>
  );
}

export default App;
