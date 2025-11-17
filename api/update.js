export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  const { id, status } = req.body;

  if (!id || !status) {
    return res.status(400).json({ message: "ID and status are required" });
  }

  const { MongoClient, ObjectId } = require("mongodb");

  try {
    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    const database = client.db("staffDB");
    const collection = database.collection("applications");

    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status } }
    );

    client.close();
    res.status(200).json({ message: "Application status updated!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating application." });
  }
}
