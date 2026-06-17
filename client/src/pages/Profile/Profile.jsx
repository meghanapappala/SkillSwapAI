import { useState } from "react";
import { useAuth } from "../../context/useAuth";

function Profile() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState({
    bio: user.bio,
    location: user.location,
    availability: user.availability,
    teach: user.skillsTeach.join(", "),
    learn: user.skillsLearn.join(", "),
  });

  function updateField(event) {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function saveProfile(event) {
    event.preventDefault();
    updateUser({
      bio: profile.bio,
      location: profile.location,
      availability: profile.availability,
      skillsTeach: profile.teach.split(",").map((skill) => skill.trim()).filter(Boolean),
      skillsLearn: profile.learn.split(",").map((skill) => skill.trim()).filter(Boolean),
    });
  }

  return (
    <div className="page">
      <section className="profile-layout">
        <aside className="card profile-summary">
          <div className="avatar large-avatar">{user.avatar}</div>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
          <p>{user.rating} rating · {user.location}</p>
          <div className="chips">
            {user.badges.map((badge) => <span className="chip" key={badge}>{badge}</span>)}
          </div>
        </aside>
        <form className="card profile-form" onSubmit={saveProfile}>
          <p className="eyebrow">Profile</p>
          <h2>Keep your teaching profile useful and specific.</h2>
          <label>Bio<textarea name="bio" value={profile.bio} onChange={updateField} rows="4" /></label>
          <div className="form-grid">
            <label>Location<input name="location" value={profile.location} onChange={updateField} /></label>
            <label>Availability<input name="availability" value={profile.availability} onChange={updateField} /></label>
            <label>Skills you teach<input name="teach" value={profile.teach} onChange={updateField} /></label>
            <label>Skills you want<input name="learn" value={profile.learn} onChange={updateField} /></label>
          </div>
          <button className="primary-button" type="submit">Save profile</button>
        </form>
      </section>
    </div>
  );
}

export default Profile;
