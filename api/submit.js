import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  const data = req.body;
  const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;
  const MONGO_URI = process.env.MONGODB_URI;

  if (!WEBHOOK_URL || !MONGO_URI) {
    return res.status(500).json({ message: "Missing environment variables" });
  }

  try {
    // 1. Send to Discord webhook
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: "📩 **New Staff Application Received:**\n```json\n" 
          + JSON.stringify(data, null, 2) 
          + "\n```",
      }),
    });

    // 2. Save to MongoDB
    const client = new MongoClient(MONGO_URI);
    await client.connect();

    // Auto-selects the DB from the Mongo URI
    const database = client.db();
    const collection = database.collection("applications");

    await collection.insertOne({
      ...data,
      status: "pending",
      createdAt: new Date(),
    });

    await client.close();

    return res.status(200).json({ message: "Application submitted successfully!" });

  } catch (error) {
    console.error("Error during submission:", error);
    return res.status(500).json({ message: "Error processing the request" });
  }
}
