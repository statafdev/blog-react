import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddPost from "./pages/AddPost";
import PostDetails from "./pages/PostDetails";
import { useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home posts={posts} />} />
        <Route path="/add" element={<AddPost setPosts={setPosts} />} />
        <Route path="/post/:id" element={<PostDetails posts={posts} />} />
      </Routes>
    </Router>
  );
}

export default App;
