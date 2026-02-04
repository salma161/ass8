import { db } from "../../connectionDB.js";

export const createIndex = async (req, res) => {
  try {
    const index = await db.collection("books").createIndex({ title: 1 });

    res.status(201).json({
      msg: "index created",
      index,
    });
  } catch (err) {
    res.status(500).json({
      msg: "error",
      error: err.message,
    });
  }
};

export const createBook = async (req, res) => {
  const { title, author, year, genres } = req.body;
  try {
    const book = await db
      .collection("books")
      .insertOne({ title, author, year, genres });
    res.status(201).json({ msg: "created", book });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const createBooks = async (req, res) => {
  try {
    const books = await db.collection("books").insertMany(req.body);
    res.status(201).json({ msg: "created", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const updateBook = async (req, res) => {
  const { title } = req.params;
  try {
    const result = await db
      .collection("books")
      .updateOne({ title: title }, { $set: { year: 2022 } });
    if (res.matchedCount < 1) {
      res.status(404).json({ msg: "book not found" });
    }
    res.status(200).json({ msg: "updated", result });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findBook = async (req, res) => {
  const { title } = req.query;
  try {
    const book = await db.collection("books").findOne({ title: title });
    if (!book) {
      return res.status(404).json({ msg: "book not found" });
    }
    res.status(200).json({ msg: "done", book });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findBookByYear = async (req, res) => {
  const { from, to } = req.query;
  try {
    const books = await db
      .collection("books")
      .find({ year: { $gte: Number(from), $lte: Number(to) } })
      .toArray();
    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findBookByGenre = async (req, res) => {
  const { genre } = req.query;
  try {
    const books = await db
      .collection("books")
      .find({ genres: { $in: [genre] } })
      .toArray();
    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findWithLimit = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .find()
      .skip(2)
      .limit(3)
      .sort({ year: -1 })
      .toArray();
    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findByYearInt = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .find({ year: { $type: 16 } })
      .toArray();
    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const findByExclude = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .find({ genres: { $nin: ["horror", "science fiction"] } })
      .toArray();
    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const deleteBooks = async (req, res) => {
  const { year } = req.query;
  try {
    const result = await db
      .collection("books")
      .deleteMany({ year: { $lt: Number(year) } });
    if (res.deletedCount < 1) {
      return res.status(404).json({ msg: "no books to delete" });
    }
    res.status(200).json({ msg: "done", result });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const aggregate1 = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .aggregate([
        {
          $match: {
            year: { $gt: 2000 },
          },
        },
        { $sort: { year: -1 } },
      ])
      .toArray();

    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const aggregate2 = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .aggregate([
        {
          $match: {
            year: { $gt: 2000 },
          },
        },
        { $project: { genres: 0, _id: 0 } },
      ])
      .toArray();

    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const aggregate3 = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .aggregate([
        {
          $unwind: {
            path: "$genres",
          },
        },
      ])
      .toArray();

    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};

export const aggregate4 = async (req, res) => {
  try {
    const books = await db
      .collection("books")
      .aggregate([
        {
          $addFields: {
            bookIdStr: { $toString: "$_id" },
          },
        },
        {
          $lookup: {
            from: "logs",
            localField: "bookIdStr",
            foreignField: "book_id",
            as: "book_details",
          },
        },
        {
          $project: {
            action: 1,
            book_details: 1,
          },
        },
      ])
      .toArray();

    if (books.length < 1) {
      return res.status(404).json({ msg: "no books to show" });
    }
    res.status(200).json({ msg: "done", books });
  } catch (err) {
    res.status(500).json({ msg: "error", error: err.message });
  }
};
