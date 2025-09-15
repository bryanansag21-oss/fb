import React from "react";
import { FaCamera } from "react-icons/fa";  
import "../styles/ProfileHeader.css";

export default function ProfileHeader({ user }) {
  return (
    <section className="profile-header">
      <div
          className="cover"
            style={{ backgroundImage: `url(${user.cover})` }}>
        <div className="cover-camera">
       <FaCamera />
      </div>
      </div>

      <div className="avatar-wrapper">
        <img className="avatar-lg" src={user.avatar} alt="profile" />
        <div className="camera-icon">
          <FaCamera /> 
        </div>
      </div>

      <div className="profile-info">
        <h2>{user.name}</h2>
        
        {/* Friends and Followers side by side */}
        <div className="friends-followers">
          <p className="friends">{user.friends} followers           100 following</p>
          <p className="Bio">{user.bio}</p>
        </div>
        
        <p className="handle">{user.handle}</p>
        
        <div className="actions">
          <button className="add-story">+ Add to Story</button>
          <button className="edit-profile">Edit Profile</button>
          <button className="more-options">...</button>
        </div>
      </div>
    </section>
  );
}
