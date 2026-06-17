import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function Login() {
  const [email, setEmail] = useState("meghana@skillswap.ai");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    login(email);
    navigate("/dashboard");
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p>
        <h1>Login to SkillSwap AI</h1>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input type="password" placeholder="Use any password for demo" required />
        </label>
        <button className="primary-button full-button" type="submit">Login</button>
        <p>New here? <Link to="/register">Create an account</Link></p>
      </form>
    </section>
  );
}
import axios from "axios";

const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    navigate("/dashboard");

  } catch (error) {

    alert(error.response.data.message);

  }
};
export default Login;
