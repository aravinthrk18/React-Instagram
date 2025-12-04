import React, { useEffect, useState } from "react";

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("https://instagram-backend-iuaz.onrender.com/profile")
      .then((res) => res.json())
      .then((data) => setProfile(data));

    fetch("https://instagram-backend-iuaz.onrender.com/suggestions")
      .then((res) => res.json())
      .then((data) => {
        // Add follow state to every suggestion
        const updated = data.map(item => ({
          ...item,
          isFollowed: false
        }));
        setSuggestions(updated);
      });
  }, []);

  // Toggle Follow / Following
  const toggleFollow = (id) => {
    const updated = suggestions.map(item =>
      item.id === id ? { ...item, isFollowed: !item.isFollowed } : item
    );
    setSuggestions(updated);
  };

  if (!profile) return null;

  return (
    <div className="suggest-box">

      {/* PROFILE */}
      <div className="suggest-profile">
        <img src={profile.profile_pic} className="suggest-pic" />
        <div className="profile-info">
          <b>{profile.username}</b>
          <p className="profile-name">{profile.name}</p>
        </div>
        <button className="switch-btn">Switch</button>
      </div>

      {/* HEADER */}
      <div className="suggest-header">
        <p className="suggest-title">Suggested for you</p>
        <b className="see-all">see all</b>
      </div>

      {/* LIST */}
      {suggestions.map((sug) => (
        <div className="suggest-item" key={sug.id}>
          <img src={sug.profile_pic} className="suggest-pic" />

          <div className="suggest-user">
            <b>{sug.username}</b>
            <p>Followed by others</p>
          </div>

          <button
            className={`follow-btn ${sug.isFollowed ? "following" : ""}`}
            onClick={() => toggleFollow(sug.id)}
          >
            {sug.isFollowed ? "Following" : "Follow"}
          </button>
        </div>
      ))}

    </div>
  );
}

export default Suggestions;
