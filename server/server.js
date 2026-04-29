const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todos = [];

app.post("/todos", (req, res) => {
  const { title } = req.body;
  
  const todo = {
    id: Date.now(), title
  };

  todos.push(todo)

  res.status(200);
  res.json(todos);
});

app.get("/todos", (req, res) => {
  res.status(200);
  res.json(todos);
})

app.get("/", (req, res) => {
  res.send("setver is working");
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});