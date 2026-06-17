import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    teach: "",
    learn: "",
  });

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          location: form.location,
          skillsTeach: form.teach
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
          skillsLearn: form.learn
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        }
      );

      alert(response.data.message || "Registration Successful");

      // Save JWT token
      localStorage.setItem("token", response.data.token);

      navigate("/dashboard");
    } catch (error) {
  console.log("Full Error:", error);

  if (error.response) {
    console.log("Backend Response:", error.response.data);
    alert(JSON.stringify(error.response.data));
  } else {
    alert(error.message);
  }
}
  }

  return (
    <section className="auth-page">
      <form className="auth-card wide-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Create profile</p>

        <h1>Create your SkillSwap AI Account</h1>

        <div className="form-grid">

          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={updateField}
            />
          </label>

          <label>
            Skills You Teach
            <input
              name="teach"
              value={form.teach}
              onChange={updateField}
              placeholder="React, Java"
            />
          </label>

          <label>
            Skills You Want to Learn
            <input
              name="learn"
              value={form.learn}
              onChange={updateField}
              placeholder="Python, Photography"
            />
          </label>

        </div>

        <button className="primary-button full-button" type="submit">
          Create Account
        </button>
      </form>
    </section>
  );
}

export default Register;