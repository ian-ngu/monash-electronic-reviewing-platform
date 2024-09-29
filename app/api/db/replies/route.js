import clientPromise from "@/app/api/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    const { searchParams } = new URL(request.url);

    if (searchParams.has("reviewId")){
        // Fetch the reply for the review with the specified id
        const reviewId = searchParams.get("reviewId");
        const ObjectId = require("mongodb").ObjectId;
        const reply = await db
            .collection("replies")
            .findOne({ review_id: new ObjectId(reviewId) });
    
        return new Response(
            JSON.stringify({ status: 200, data: reply }),
            { status: 200, headers: { "Content-Type": "application/json" } }
        );

    }
    
  } catch (error) {
    console.error("An error occurred while fetching review data:", error);
    throw error;
    return new Response(
      JSON.stringify({
        error: `An error occurred when fetching review data. ${error.message}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}