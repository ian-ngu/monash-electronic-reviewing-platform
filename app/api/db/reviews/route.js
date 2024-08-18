import clientPromise from "@/app/api/lib/mongodb";
import { ObjectId } from "mongodb";
import Review from '@/app/models/Review';
import mongoose from 'mongoose';

const url = process.env.MONGO_URL;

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

export async function POST(request) {
    try{ 
        const jsonBody = await request.json();
        const {userId, reviewTitle, reviewContent, reviewRating} = jsonBody;
        // Connect to the MongoDB database
        mongoose.connect(url);
        //create a new review
        const review = await Review.create({userId, reviewTitle, reviewContent, reviewRating});
        // Return a successful response with the created review
        return new Response(JSON.stringify(review), {
            status: 201,  
            headers: {
                'Content-Type': 'application/json'
            }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Database error' }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
}