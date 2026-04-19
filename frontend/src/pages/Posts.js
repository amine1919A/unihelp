import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import "../styles/Posts.css";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  // 🔥 FETCH POSTS
  const fetchPosts = useCallback(async () => {
    try {
      const res = await api.get("posts/");
      setPosts(res.data);
      setError("");
    } catch (err) {
      console.error("GET ERROR:", err);
      setError("Failed to load posts ❌");
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // 🔥 CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE
        await api.put(`posts/${editingId}/`, {
          titre: title,
          content: content,
        });
      } else {
        // CREATE
        await api.post("posts/", {
          titre: title,
          content: content,
        });
      }

      setTitle("");
      setContent("");
      setEditingId(null);
      fetchPosts();
    } catch (err) {
      console.error("POST ERROR:", err.response?.data || err);
      setError("Error saving post ❌");
    }
  };

  // 🔥 DELETE
  const handleDelete = async (id) => {
    try {
      await api.delete(`posts/${id}/`);
      fetchPosts();
    } catch (err) {
      console.error("DELETE ERROR:", err);
      setError("Error deleting post ❌");
    }
  };

  // 🔥 EDIT
  const handleEdit = (post) => {
    setTitle(post.titre);
    setContent(post.content);
    setEditingId(post.id);
  };

  return (
    <div className="posts-page">
      <div className="posts-wrapper">

        <h1 className="posts-header">📌 Posts Dashboard</h1>

        {error && <div className="posts-error">{error}</div>}

        {/* 🔹 CREATE / UPDATE */}
        <div className="posts-create-box">
          <h2>{editingId ? "✏️ Update Post" : "➕ Create Post"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <button type="submit">
              {editingId ? "Update" : "Create"}
            </button>
          </form>
        </div>

        {/* 🔹 LIST */}
        <div className="posts-list-box">
          <h2>📄 All Posts</h2>

          {posts.length === 0 ? (
            <p>No posts found</p>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="post-card">
                <h3>{post.titre}</h3>
                <p>{post.content}</p>

                <div className="post-actions">
                  <button onClick={() => handleEdit(post)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(post.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Posts;