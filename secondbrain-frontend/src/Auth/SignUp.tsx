import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../src/Button/Button";
import Input from "../src/Input/Input";

import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    toast("You are already logged in.", {
      duration: 3000, // Duration in milliseconds (6 seconds here)
    });

    navigate("/");
  }
}, [navigate]);
  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/v1/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Signup failed");
      }

      const data = await response.json();
      console.log("Response data:", data);
      // Store the token in localStorage
      localStorage.setItem("token", data.token);
      // Navigate to the home page after successful signup
      navigate("/");

      // ✅ Show success toast
   toast.success("Signup successful!", {
     duration: 6000, // 6 seconds
   });
    } catch (error) {
      console.error("Error occurred while signing up:", error);

      // ❌ Show error toast
      toast.error("Signup failed. Please try again.");
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-200 flex justify-center items-center overflow-x-hidden">
      <div className="bg-white rounded border min-w-48 h-62 p-4 flex flex-col gap-4 justify-center items-center">
        <Input value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <Button variant="primary" text="Sign Up" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default SignUp;
