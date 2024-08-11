import { MongoClient } from 'mongodb';

// Replace the uri string with your connection string.
const uri = process.env.MONGO_URL;

export async function GET() {
  const client = new MongoClient(uri);

  try {
    console.log("connecting");
    await client.connect();
    console.log("connected");
    const database = client.db('electronicReviewingPlatformDB');
    const collection = database.collection('businesses');

    const result = await collection.find().toArray(); // finding all the business data

    client.close();

    return new Response(JSON.stringify(result), {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Database error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
