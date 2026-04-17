import React, { useState } from "react";

const Login = ({ onLogin }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    const success = await onLogin(email, password);

    if (!success) {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (

    <div style={styles.container}>

      <form onSubmit={handleSubmit} className="glass-panel" style={styles.form}>

        <h2 style={styles.title}>EVENTO Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button className="btn btn-primary" type="submit" disabled={loading}>

          {loading ? "Checking..." : "Login"}

        </button>

      </form>

    </div>

  );

};

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "var(--background)"
  },

  form: {
    width: "320px",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
  },

  title: {
    textAlign: "center",
    color: "var(--primary)",
    marginBottom: "10px"
  },

  input: {
    padding: "10px",
    border: "1px solid var(--border)",
    borderRadius: "6px",
    fontSize: "14px"
  },

  error: {
    color: "red",
    fontSize: "14px",
    textAlign: "center"
  }

};

export default Login;