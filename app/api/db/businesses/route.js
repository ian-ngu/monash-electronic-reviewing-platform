import clientPromise from "@/app/api/lib/mongodb";
import { fetchAggregatedBusinessReviews } from "../../lib/data";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    const { searchParams } = new URL(request.url);

    if (searchParams.has("query")) {
      // Fetch businesses matching the query
      const query = {};

      // Handle search by business name
      query.name = { $regex: searchParams.get("query"), $options: 'i' }; // Case-insensitive search

      // Handle additional query parameters if needed
      searchParams.forEach((value, key) => {
        if (key !== 'query' && key !== 'limit' && key !== 'page' && key !== 'stars' && value !== '') {
          query[key] = value;
        }
      });

      console.log(query);

      // Get the limit and page from the searchParams
      const limit = parseInt(searchParams.get('limit')) || 5; // Default limit is 10
      const page = parseInt(searchParams.get('page')) || 1; // Default page is 1

      // Calculate the number of documents to skip
      const skip = (page - 1) * limit;

      // Fetch the total number of businesses that match the query
      const totalBusinesses = await db.collection("businesses").countDocuments(query);

      // Calculate the total number of pages
      const totalPages = Math.ceil(totalBusinesses / limit);

      const businesses = await db
        .collection("businesses")
        .find(query)
        .skip(skip)
        .limit(limit)
        .toArray();

      // if (searchParams.has("stars")) {
      //   const filteredBusinesses = [];
      //   const starRatings = searchParams.get("stars").split(',').map(Number);

      //   for (const business of businesses) {
      //     try {
      //       const businessData = await fetchAggregatedBusinessReviews(business._id);
      //       if (starRatings.includes(businessData.averageRating.toString())) {
      //         filteredBusinesses.push(business);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching review data:', error);
      //     }
      //   }

      //   return new Response(
      //     JSON.stringify({ status: 200, data: filteredBusinesses, totalPages }),
      //     { status: 200, headers: { "Content-Type": "application/json" } }
      //   )

      // }

      return new Response(
        JSON.stringify({ status: 200, data: businesses, totalPages }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )

    } else if (searchParams.has("id")) {
      // Fetch a single business by id
      const id = searchParams.get("id");
      const ObjectId = require("mongodb").ObjectId;
      const business = await db
        .collection("businesses")
        .findOne({ _id: new ObjectId(id) });

      if (!business) {
        return new Response(JSON.stringify({ error: "Business not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ status: 200, data: business }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } else {
      // Fetch all businesses matching the query
      const query = {};

      searchParams.forEach((value, key) => {
        query[key] = value;
      });

      const businesses = await db
        .collection("businesses")
        .find(query)
        .toArray();

      return new Response(JSON.stringify({ status: 200, data: businesses }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error) {
    console.log(error);
    return new Response(
      JSON.stringify({
        error: `An error occurred when fetching business data. ${error.message}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
