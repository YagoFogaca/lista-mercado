import express from "express";

const app = express();

app.get("/", (req, res) => {
  console.log("TESTE");
});

app.listen(process.env.PORT, () => {
  console.log("http://localhost:3000/");
});
