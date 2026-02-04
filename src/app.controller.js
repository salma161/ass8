import express from "express";
import { checkConnection } from "./DB/connectionDB.js";
import { authorsRouter } from "./DB/modules/authors/authors.controller.js";
import { booksRouter } from "./DB/modules/books/books.controller.js";
import { logsRouter } from "./DB/modules/logs/logs.controller.js";
const app = express();
const port = 3000;

export const bootstrap = () => {
  app.use(express.json());
  checkConnection();
  app.get("/", (req, res) => res.send("Hello World!"));

  app.use("/authors", authorsRouter)
  app.use("/books", booksRouter)
  app.use("/logs", logsRouter)

  app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({ msg: "page not found" });
  });
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
