import express from "express";
import logger from "./logger.js";
import morganMiddleware from "./morganMiddleware.js";

const app = express();

app.use(morganMiddleware);
app.use(express.json());

const user = [
  { id: 1, name: "Dominion", role: "admin" },
  { id: 2, name: "taiwo", role: "user" },
  { id: 3, name: "bolu", role: "user" },
  { id: 4, name: "kehinde", role: "user" },
];

const articles = [
  {
    id: 101,
    title: "Why you should'nt use supabase for your startup",
    userId: 1,
  },
  { id: 102, title: "How i created my startup", userId: 2 },
  { id: 103, title: "Sewing is te best skill", userId: 3 },
  { id: 104, title: "Why you need a pvc", userId: 4 },
  { id: 105, title: "Introduction to Nodejs", userId: 1 },
];

app.get("/articles", (req, res) => {
  res.json({ message: "Hello", articles });
});

app.post("/articles", (req, res) => {
  const newArticle = { id: articles.length + 1, ...req.body };
  articles.push(newArticle);
  next();
  res
    .status(201)
    .json({ message: "Article posted succesfully", data: newArticle });
});

app.delete(":/id", (req, res) => {
    const articleId = pasreInt(req.params.id, 10);
    const foundArticle = articles.find((article)=> article.id === articleId)
});

app.listen(3000, () => {
  console.log(" server running on prot 3000");
});
