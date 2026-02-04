import { db } from "../connectionDB.js";

export const booksModel = db.createCollection("books", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title"],
      properties: {
        title: {
          bsonType: "string",
          minLength: 1,
          description: "title must be a non-empty string",
        },
      },
    },
  },
});
