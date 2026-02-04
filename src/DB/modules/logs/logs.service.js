import { db } from "../../connectionDB.js";

export const insertLog = async (req, res) => {
  const { book_id, action } = req.body;
  try {
    const log = await db.collection("logs").insertOne({ book_id, action });
    res.status(201).json({ msg: "created", log });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};


