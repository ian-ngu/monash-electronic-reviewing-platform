import clientPromise from "@/app/api/lib/mongodb";
import { ObjectId } from "mongodb";
import Review from "@/app/models/Review";
import mongoose from "mongoose";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    const { searchParams } = new URL(request.url);

    const businessId = searchParams.get("business_id");
    const userID = searchParams.get("user_id");
    const aggregate = searchParams.get("aggregate") === "true";
    const starRating = searchParams.get("rating");

    const sortingOrder = searchParams.get("sortingOrder");
    const reviewOrderParam = sortingOrder == "false" ? 1 : -1; // Use string comparison for correct boolean check

    // console.log(reviewOrderParam);
    // If businessId is provided, calculate average rating and total number of reviews
    if (businessId && aggregate) {
      return await aggregateBusinessReviews(db, businessId);
    } else {
      const query = {};

      if (userID) {
        query["customer_id"] = new ObjectId(userID);
      } else {
        searchParams.forEach((value, key) => {
          if (key === "sortingOrder") {
            return;
          }
          if (key === "rating" && starRating == []) {
            return;
          }
          if (key.includes("_id")) {
            query[key] = new ObjectId(value);
          } else if (key === "rating" && starRating) {
            // Convert the starRating to an array of integers
            const ratingArray = starRating.split(",").map(Number);
            // Apply the filter using $expr to round down review_rating before matching
            query["$expr"] = {
              $in: [{ $floor: "$review_rating" }, ratingArray],
            };
          } else {
            query[key] = value;
          }
        });
      }

      // -1 is descending, 1 is ascending
      const reviews = await db
        .collection("reviews")
        .find(query)
        .sort({ createdAt: reviewOrderParam })
        .toArray();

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
      reviewImage,
    } = jsonBody;
    // Connect to the MongoDB database
    mongoose.connect(url);
    const review_title = reviewTitle;
    const review_content = reviewContent;
    const review_rating = reviewRating;

    let review;
    if (reviewImage !== null) {
      // Create a new review with an image
      review = await Review.create({
        customer_id,
        business_id,
        review_title,
        review_content,
        review_rating,
        reviewImage,
      });
    } else {
      // Create a new review without an image
      review = await Review.create({
        customer_id,
        business_id,
        review_title,
        review_content,
        review_rating,
      });
    }
    console.log(review);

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

export async function PUT(request) {
  try {
    // Parse the request body
    const jsonBody = await request.json();
    const { review_id, reviewTitle, reviewContent, reviewRating, reviewImage } = jsonBody;

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    // Connect mongoose to MongoDB
    mongoose.connect(process.env.MONGO_URL);

    // Build update object with fields to modify
    const update = {};
    if (reviewTitle) update.review_title = reviewTitle;
    if (reviewContent) update.review_content = reviewContent;
    if (reviewRating) update.review_rating = reviewRating;
    if (reviewImage !== undefined) update.reviewImage = reviewImage;

    // Ensure the review_id is valid and then update the review
    if (!ObjectId.isValid(review_id)) {
      return new Response(
        JSON.stringify({ error: "Invalid review ID" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const updatedReview = await db.collection("reviews").findOneAndUpdate(
      { _id: new ObjectId(review_id) },  // Find review by its ID
      { $set: update },                  // Apply updates
      { returnOriginal: false }          // Return the updated document
    );

    // Check if the review was found and updated
    if (!updatedReview.value) {
      return new Response(
        JSON.stringify({ error: "Review not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    // Return the updated review as the response
    return new Response(JSON.stringify(updatedReview.value), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error updating review:", error);
    return new Response(
      JSON.stringify({
        error: `An error occurred when updating the review. ${error.message}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function DELETE(request) {
  try {
    // Extract review ID from the query parameter
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    // Check if ID is valid
    if (!ObjectId.isValid(id)) {
      return new Response(
        JSON.stringify({ error: "Invalid review ID" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Connect mongoose to MongoDB
    mongoose.connect(url);

    // Find and delete the review
    const deletedReview = await Review.findByIdAndDelete(id);

    // If no review is found
    if (!deletedReview) {
      return new Response(
        JSON.stringify({ message: "Review not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    // Return success response
    return new Response(
      JSON.stringify({ message: "Review deleted successfully" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error deleting review:", error);
    return new Response(
      JSON.stringify({ error: `An error occurred: ${error.message}` }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}


// Aggregate business reviews
async function aggregateBusinessReviews(db, businessId) {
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
        oneStar: {
          $sum: { $cond: [{ $eq: [{ $floor: "$review_rating" }, 1] }, 1, 0] },
        },
        twoStars: {
          $sum: { $cond: [{ $eq: [{ $floor: "$review_rating" }, 2] }, 1, 0] },
        },
        threeStars: {
          $sum: { $cond: [{ $eq: [{ $floor: "$review_rating" }, 3] }, 1, 0] },
        },
        fourStars: {
          $sum: { $cond: [{ $eq: [{ $floor: "$review_rating" }, 4] }, 1, 0] },
        },
        fiveStars: {
          $sum: { $cond: [{ $eq: [{ $floor: "$review_rating" }, 5] }, 1, 0] },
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
          oneStar: 0,
          twoStars: 0,
          threeStars: 0,
          fourStars: 0,
          fiveStars: 0,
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
    oneStar = 0,
    twoStars = 0,
    threeStars = 0,
    fourStars = 0,
    fiveStars = 0,
  } = result[0];

  return new Response(
    JSON.stringify({
      status: 200,
      data: {
        averageRating,
        numReviews,
        oneStar,
        twoStars,
        threeStars,
        fourStars,
        fiveStars,
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    },
  );
}
