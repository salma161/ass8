import mongodb, { MongoClient } from "mongodb";

export const client = new MongoClient("mongodb://localhost:27017");

export const checkConnection = async () => {
  try {
    await client.connect();
    console.log("DB connected successfully");
  } catch (err) {
    console.log(err);
  }
};

export const db = client.db("ass8");
