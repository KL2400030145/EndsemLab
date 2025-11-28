import { useState } from "react";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert(`Logged in as: ${email || "guest"}`);
  };

  const handleRegister = () => {
    alert("Redirecting to registration...");
  };

  return (
    <div>
      <Card
        title="Welcome"
        subtitle="This page uses Button, Input, Card as a login form."
      >
        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          variant="default"
        />
        <Input
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          variant="default"
        />

        <Button label="Login" variant="primary" onClick={handleLogin} />
        <Button
          label="Create Account"
          variant="secondary"
          onClick={handleRegister}
        />
      </Card>

      <Card
        title="Quick Actions"
        subtitle="Same Button component with different color (danger variant)."
        background="#fef2f2"
        borderColor="#fecaca"
      >
        <Button
          label="Delete Account"
          variant="danger"
          onClick={() => alert("Danger action")}
        />
      </Card>
    </div>
  );
}

export default Home;
