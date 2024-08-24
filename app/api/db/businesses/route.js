import clientPromise from "@/app/api/lib/mongodb";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("electronicReviewingPlatformDB");

    const { searchParams } = new URL(request.url);

    if (searchParams.has("query")){
    // Fetch businesses matching the query
      const query = {};

      // Handle search by business name
      query.name = { $regex: searchParams.get("query"), $options: 'i' }; // Case-insensitive search

      // Handle additional query parameters if needed
      searchParams.forEach((value, key) => {
        if (key !== 'query') {
          query[key] = value;
        }
      });

      const businesses = await db
        .collection("businesses")
        .find(query)
        .toArray();

      return new Response(
        JSON.stringify({ status: 200, data: businesses }),
        { status: 200, headers: { "Content-Type": "application/json" } }
    )} 
    else if(searchParams.has("id")) {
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
    return new Response(
      JSON.stringify({
        error: `An error occurred when fetching business data. ${error.message}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
