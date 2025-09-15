import React from "react";
import { FaEllipsisH } from "react-icons/fa"; 
import "../styles/Intro.css";

export default function Intro({ user }) {
  return (
    <section className="intro">
      <p>🏠 Current City: {user.location}</p>
      <p>💼 Workplace: {user.work}</p>
      <p>🎓 School: {user.school}</p>
      <p>📍 Hometown: {user.hometown}</p>
      <p> See more about yourself</p>  
    </section>
  );
}
