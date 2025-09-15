import React from "react";
import Header from "./components/Header";
import ProfileHeader from "./components/ProfileHeader";
import Tabs from "./components/Tabs";
import Intro from "./components/Intro";
import Friends from "./components/Friends";
import Photos from "./components/Photos";
import Post from "./components/Post";
import BottomNav from "./components/BottomNav";
import "./styles/global.css";

export default function App() {
  const user = {
    name: "Christine Pahayahay",
    handle: "",
    friends: "15.1k",
    bio: "Senilyn Danganan & Ken Bryan Angcot",
    avatar: "/avatar1.jpg",
    cover: "/cover.jpg",
    location: "Pagadian City",
    work: "Student / Content Creator",
    school: "West Prime Horizon Institute Inc.",
    hometown: "Pagadian City",
  };

  const posts = [
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "2 hours ago",
      content: "Hello!",
      image: "/post1.jpg",
      likes: 1254,
      comments: 346,
      shares: 1021,
    },
    {
      author: "Senilyn Danganan",
      avatar: "/avatar2.jpg",
      time: "10 hours ago",
      content: "Hmm?",
      image: "/post2.jpg",
      likes: 456,
      comments: 100,
      shares: 89,
    },
    {
      author: "Ken Bryan Angcot",
      avatar: "/avatar3.jpg",
      time: "5 hours ago",
      content: "How can we be together?",
      image: "/post3.jpg",
      likes: 781,
      comments: 90,
      shares: 25,
    },
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "kags",
      image: "/post4.jpg",
      likes: 645,
      comments: 90,
      shares: 90,
    },
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "2 hours ago",
      content: "oiii",
      image: "/post5.jpg",
      likes: 125,
      comments: 46,
      shares: 121,
    },
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "10 hours ago",
      content: "zuppp",
      image: "/post6.jpg",
      likes: 455,
      comments: 100,
      shares: 80,
    },
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "trio",
      image: "/post7.jpg",
      likes: 78,
      comments: 80,
      shares: 25,
    },
    {
      author: "Christine Pahayahay",
      avatar: "/avatar1.jpg",
      time: "5 hours ago",
      content: "halerr",
      image: "/post4.jpg",
      likes: 645,
      comments: 90,
      shares: 60,
    },
  ];

  const friends = [
    { name: "Senilyn Danganan", avatar: "/friend1.jpg" },
    { name: "Ken Bryan Angcot", avatar: "/friend2.jpg" },
    { name: "Se Nie", avatar: "/friend7.jpg" },
    { name: "Ken's", avatar: "/friend8.jpg" },
    { name: "Ash", avatar: "/friend5.jpg" },
    { name: "Bryan", avatar: "/friend6.jpg" },
  ];

  const photos = [
    "/photo1.jpg",
    "/photo2.jpg",
    "/post3.jpg",
    "/post2.jpg",
    "/post1.jpg",
    "/post4.jpg",
  ];

  return (
    <div className="app-root">
      <Header />
      <ProfileHeader user={user} />
      <Tabs />
      <Intro user={user} />
      <Friends friends={friends} />
      <Photos photos={photos} />

      {/* Show create post box only above the first post */}
      {posts.map((p, i) => (
        <Post key={i} post={p} showCreateBox={i === 0} />
      ))}

      <BottomNav />
    </div>
  );
}
