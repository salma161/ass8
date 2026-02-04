import { Router } from "express";
import * as b from "./books.service.js";
export const booksRouter = Router();

booksRouter.post("/index", b.createIndex);
booksRouter.post("/", b.createBook);
booksRouter.post("/batch", b.createBooks);
booksRouter.get("/title", b.findBook);
booksRouter.get("/year", b.findBookByYear);
booksRouter.get("/genre", b.findBookByGenre);
booksRouter.get("/skipLimit", b.findWithLimit);
booksRouter.get("/year-integer", b.findByYearInt);
booksRouter.get("/exclude-genres", b.findByExclude);
booksRouter.delete("/delete", b.deleteBooks);
booksRouter.get("/aggregate1", b.aggregate1);
booksRouter.get("/aggregate2", b.aggregate2);
booksRouter.get("/aggregate3", b.aggregate3);
booksRouter.get("/aggregate4", b.aggregate4);
booksRouter.patch("/:title", b.updateBook);
