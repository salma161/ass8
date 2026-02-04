import { db } from "../../connectionDB.js";

export const createAuthor = async (req, res, next) => {
  const { name, nationality } = req.body;
  try {
    const author = await db
      .collection("authors")
      .insertOne({ name, nationality });
    res.status(201).json({ msg: "created", author });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};


