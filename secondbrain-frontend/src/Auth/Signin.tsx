import { useNavigate } from "react-router-dom";
import Button from "../src/Button/Button";
import Input from "../src/Input/Input";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Signin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  // useEffect to check if the user is already logged in
  // If they are, redirect them to the home page
  useEffect(() => {
    if (localStorage.getItem("token")) {
      toast("You are already logged in.", {
        duration: 3000, // Duration in milliseconds (3 seconds here)
      });
      navigate("/");
    }
  }, [navigate]);
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/signin", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username,
          password,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        console.error("Login failed:", errorData);
        toast.error("Login failed. Please check your credentials.");
        return;
      }
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/");
      }
      toast.success("Login successful!");
    } catch (error) {
      console.error("Error occurred while logging in:", error);
      toast.error("Login failed. Please try again.");
    }
  };
  return (
    <div className=" h-screen w-screen bg-gray-200 flex justify-center items-center overflow-x-hidden">
      <div className=" bg-white rounded border min-w-48 h-62 p-4 flex flex-col gap-4 justify-center items-center">
        <Input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <Button onClick={() => handleLogin()} variant="primary" text="Login" />
      </div>
    </div>
  );
};
export default Signin;
