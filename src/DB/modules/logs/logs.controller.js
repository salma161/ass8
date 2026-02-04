import { Router } from "express";
import * as l from "./logs.service.js";

export const logsRouter = Router();

  logsRouter.post("/", l.insertLog)
  

