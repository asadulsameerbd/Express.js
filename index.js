const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Sameer,what you doing");
});

const user = [
  { id: 1, name: "Snigdha", email: "Snigdha@gmail.com" },
  { id: 2, name: "Reshmi", email: "Reshmi@gmail.com" },
  { id: 3, name: "Ema", email: "ema@gmail.com" },
];

app.post("/users", (req, res) => {
  const newUser = req.body;
  newUser.id = user.length + 1;
  user.push(newUser);
  res.send(newUser)
});

app.get("/users", (req, res) => {
  res.send(user);
});

app.listen(port, () => {
  console.log(`Project running on the Port ${port}`);
});
