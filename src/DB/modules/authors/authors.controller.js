import { Router } from "express";
import * as a from "./authors.service.js";
export const authorsRouter = Router();

authorsRouter.post("/", a.createAuthor);
