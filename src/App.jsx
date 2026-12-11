
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";
import "./App.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  function handleRegister(e) {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful!");
    navigate("/login");
  }

  return (
    <div className="auth-card">
      <h1>Create Account</h1>
      <p>Register to get started</p>

      <form onSubmit={handleRegister}>
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type={show ? "text" : "password"}
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label className="show-password">
          <input
            type="checkbox"
            checked={show}
            onChange={() => setShow(!show)}
          />
          Show Password
        </label>

        <button type="submit">Register</button>
      </form>

      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

function Login({ setLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("loggedIn", "true");
      setLoggedIn(true);
      navigate("/dashboard");
    } else {
      alert("Invalid email or password!");
    }
  }

  return (
    <div className="auth-card">
      <h1>Welcome Back</h1>
      <p>Login to your account</p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}

function Dashboard({ setLoggedIn }) {
  const user = JSON.parse(localStorage.getItem("user"));

  function logout() {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <h2>Welcome, {user?.name}!</h2>
      <p>You have successfully logged in.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  return (
    <BrowserRouter>
      <div className="app">
        <nav>
          <h2>AuthApp</h2>
          <div>
            {!loggedIn && <Link to="/register">Register</Link>}
            {!loggedIn && <Link to="/login">Login</Link>}
            {loggedIn && <Link to="/dashboard">Dashboard</Link>}
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/login"
            element={<Login setLoggedIn={setLoggedIn} />}
          />
          <Route
            path="/dashboard"
            element={
              loggedIn
                ? <Dashboard setLoggedIn={setLoggedIn} />
                : <Navigate to="/login" />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
