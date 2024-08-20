import clientPromise from "@/app/api/lib/mongodb";
import { ObjectId } from "mongodb";
import Review from "@/app/models/Review";
import mongoose from "mongoose";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    const { searchParams } = new URL(request.url);

    // Extract businessId from query parameters
    const businessId = searchParams.get("id");
    // If businessId is provided, calculate average rating and total number of reviews
    if (businessId) {
      // Convert string ID to ObjectId
      const objectId = new ObjectId(businessId);
      const aggregationPipeline = [
        {
          $match: { business_id: objectId }, // Use the converted ObjectId
        },
        {
          $group: {
            _id: null,
            averageRating: { $avg: "$review_rating" }, // Calculate average rating
            numReviews: { $sum: 1 }, // Count total number of reviews
            reviews1: {
              $sum: { $cond: [{ $eq: ["$review_rating", 1] }, 1, 0] },
            },
            reviews2: {
              $sum: { $cond: [{ $eq: ["$review_rating", 2] }, 1, 0] },
            },
            reviews3: {
              $sum: { $cond: [{ $eq: ["$review_rating", 3] }, 1, 0] },
            },
            reviews4: {
              $sum: { $cond: [{ $eq: ["$review_rating", 4] }, 1, 0] },
            },
            reviews5: {
              $sum: { $cond: [{ $eq: ["$review_rating", 5] }, 1, 0] },
            },
          },
        },
      ];

      const result = await db
        .collection("reviews")
        .aggregate(aggregationPipeline)
        .toArray();

      // Handle case where no reviews are found
      if (result.length === 0) {
        return new Response(
          JSON.stringify({
            status: 200,
            data: {
              averageRating: 0,
              numReviews: 0,
              reviews1: 0,
              reviews2: 0,
              reviews3: 0,
              reviews4: 0,
              reviews5: 0,
            },
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          },
        );
      }

      const {
        averageRating = 0,
        numReviews = 0,
        reviews1 = 0,
        reviews2 = 0,
        reviews3 = 0,
        reviews4 = 0,
        reviews5 = 0,
      } = result[0];

      return new Response(
        JSON.stringify({
          status: 200,
          data: {
            averageRating,
            numReviews,
            reviews1,
            reviews2,
            reviews3,
            reviews4,
            reviews5,
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    } else {
      const query = {};

      searchParams.forEach((value, key) => {
        key.includes("_id")
          ? (query[key] = new ObjectId(value))
          : (query[key] = value);
      });

      const reviews = await db.collection("reviews").find(query).toArray();

      return new Response(JSON.stringify({ status: 200, data: reviews }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: `An error occurred when fetching review data. ${error.message}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
const url = process.env.MONGO_URL;

export async function POST(request) {
  try {
    const jsonBody = await request.json();
    const {
      customer_id,
      reviewTitle,
      reviewContent,
      reviewRating,
      business_id,
    } = jsonBody;
    console.log(jsonBody);
    // Connect to the MongoDB database
    mongoose.connect(url);
    const review_title = reviewTitle;
    const review_content = reviewContent;
    const review_rating = reviewRating;
    //create a new review
    const review = await Review.create({
      customer_id,
      business_id,
      review_title,
      review_content,
      review_rating,
    });
    // Return a successful response with the created review
    return new Response(JSON.stringify(review), {
      status: 201,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Database error" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
