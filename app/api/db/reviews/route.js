import clientPromise from "@/app/api/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db('electronicReviewingPlatformDB');

    const { searchParams } = new URL(request.url);
    const query = {};

    searchParams.forEach((value, key) => {
      key.includes("_id") ? query[key] = new ObjectId(value) : query[key] = value;
    });

    const reviews = await db
      .collection("reviews")
      .find(query)
      .toArray();

    return new Response(JSON.stringify({ status: 200, data: reviews }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: `An error occurred when fetching review data. ${error.message}` }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}