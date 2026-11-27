const express = require("express");
const app = express();

app.use(express.json());

let nextPostId = 1;
let nextCommentId = 1;
const posts = []; 

app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  const post = {
    id: nextPostId++,
    title,
    content,
    comments: [],
  };
  posts.push(post);
  res.status(201).json(post);
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;

  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);
  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const [deleted] = posts.splice(index, 1);
  res.json({ message: "Post deleted", post: deleted });
});

app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const comment = {
    id: nextCommentId++,
    author: req.body.author || "Anonymous",
    text: req.body.text ?? req.body.content,
  };
  post.comments.push(comment);
  res.status(201).json(comment);
});

// Read post comments
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post.comments);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});