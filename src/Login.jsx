import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // for response

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      // ✅ API Call
      const response = await fetch("http://localhost:8080/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      // ✅ Convert response
      const data = await response.text();

      // ✅ Handle success / error
      if (response.ok) {
        setMessage("✅ " + data);
      } else {
        setMessage("❌ " + data);
      }

    } catch (error) {
      console.error(error);
      setMessage("❌ Server error! Backend not running?");
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        {/* ✅ Show backend response */}
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default Login;