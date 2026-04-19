import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/Posts.css";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  // 🔹 GET POSTS
  const fetchPosts = async () => {
    try {
      const res = await api.get("posts/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔹 CREATE or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE
        await api.put(
          `posts/${editingId}/`,
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEditingId(null);
      } else {
        // CREATE
        await api.post(
          "posts/",
          { title, content },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setTitle("");
      setContent("");
      fetchPosts();

    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 DELETE
  const handleDelete = async (id) => {
    try {
      await api.delete(`posts/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 EDIT
  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post.id);
  };

  return (
    <div className="posts-container">
      <h1>Posts Dashboard</h1>

      {/* FORM */}
      <form className="post-form" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
        />

        <button type="submit">
          {editingId ? "Update Post" : "Create Post"}
        </button>
      </form>

      {/* LIST */}
      {posts.map((post) => (
        <div className="post-card" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>

          <div className="actions">
            <button onClick={() => handleEdit(post)}>Edit</button>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Posts;