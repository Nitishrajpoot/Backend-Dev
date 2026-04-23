// routes/user.js
import express from "express";
const router = express.Router();

const users = [
  { id: 1, name: "Nitish" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Neha" }
];

router.get("/", (req, res) => {
  const { name } = req.query;

  if (name) {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
    return res.json(filtered);
  }

  res.json(users);
});

export default router;