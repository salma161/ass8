import { db } from "../connectionDB.js";

export const logsModel = db.createCollection("logs", {
  capped: true,
  size: 1024 * 1024,
});
