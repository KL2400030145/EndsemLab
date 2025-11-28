import { useState } from "react";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

function Profile() {
  const [name, setName] = useState("Student Name");
  const [bio, setBio] = useState("Frontend developer in training");

  return (
    <div>
      <Card
        title="Profile Settings"
        subtitle="Here the components are reused for profile editing."
        background="#eff6ff"
        borderColor="#bfdbfe"
      >
        <Input
          label="Display Name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          variant="success"
        />

        <Input
          label="Short Bio"
          placeholder="Tell something about yourself"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          style={{ height: "60px" }}
        />

        <Button
          label="Save Changes"
          variant="primary"
          onClick={() => alert("Profile saved")}
          style={{ marginTop: "4px" }}
        />

        <Button
          label="Reset"
          variant="outline"
          onClick={() => {
            setName("Student Name");
            setBio("Frontend developer in training");
          }}
        />
      </Card>

      <Card
        title="Preview"
        subtitle="Same Card component used as a display card."
        background="#ffffff"
      >
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>Bio:</strong> {bio}
        </p>
      </Card>
    </div>
  );
}

export default Profile;
