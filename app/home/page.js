"use client";
import React, { useState, useEffect } from "react";
import Rating from "@mui/material/Rating";
import { useSession } from "next-auth/react";
import {
  fetchBusinessesByCampus,
  fetchReviewsByBusinessId,
} from "@/app/api/lib/data";
import Review from "../components/Review";
import {
  getBusinessRating,
  getNumberOfBusinessReviews,
} from "@/app/api/lib/utils";

export default function Home() {
  // session data
  const { data: session } = useSession();

  // state to hold business and review data
  const [businessData, setBusinessData] = useState([]);
  const [reviewData, setReviewData] = useState([]);
  const [selectedBusinessIndex, setSelectedBusinessIndex] = useState(0); // State for selected business index
  const [error, setError] = useState(null);

  // Fetch businesses and reviews on initial render
  useEffect(() => {
    try {
      fetchBusinessesByCampus("Clayton").then((result) =>
        setBusinessData(result.slice(0, 10)),
      );
    } catch (error) {
      setError(error);
    }
  }, []);

  useEffect(() => {
    try {
      businessData.forEach(async (business) => {
        const reviews = await fetchReviewsByBusinessId(business._id);
        setReviewData((currentReviews) => [...currentReviews, ...reviews]);
      });
    } catch (error) {
      setError(error);
    }
  }, [businessData]);


  // Compute ratings for each business
  const businessDataWithRatings = businessData.map((merchant) => {
    const rating = getBusinessRating(reviewData, merchant._id);
    const reviews = getNumberOfBusinessReviews(reviewData, merchant._id);
    return { ...merchant, rating, reviews };
  });

  // Sort businesses by rating in descending order
  const sortedBusinessData = businessDataWithRatings.sort(
    (a, b) => b.rating - a.rating,
  );

  // Handle business selection
  const handleBusinessSelection = (index) => {
    setSelectedBusinessIndex(index);
  };

  // Get selected business data
  const selectedBusiness =
    businessData.length > 0 ? businessData[selectedBusinessIndex] : {};

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Review></Review>
      <div className="relative h-2/3 flex-none bg-red-500">
        <img
          src="https://images.squarespace-cdn.com/content/v1/62330a82200a5d4bcb765699/ba7c54ee-473d-44f4-a607-1bb3416288b2/cafe44_054.jpg"
          alt="Placeholder"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="2xl:w-1/8 absolute h-2/3 h-5/6 w-5/6 rounded-2xl bg-white bg-opacity-70 p-4 shadow-lg md:w-1/3 xl:w-1/4"
          style={{ top: "8.33%", left: "8.33%" }}
        >
          <div className="relative h-2/3 flex-none overflow-hidden">
            <img
              src={
                selectedBusiness.image_url ||
                "https://media.istockphoto.com/id/1335247217/vector/loading-icon-vector-illustration.jpg?s=612x612&w=0&k=20&c=jARr4Alv-d5U3bCa8eixuX2593e1rDiiWnvJLgHCkQM="
              }
              alt="Placeholder"
              className="absolute inset-0 h-full w-full rounded-2xl object-contain"
            />
          </div>
          <div className="m-2 h-1/3 flex-none rounded-2xl p-2">
            <div className="mb-2 flex items-center space-x-4">
              <Rating
                size="large"
                name="read-only"
                precision={0.01}
                readOnly
                sx={{
                  "& .MuiRating-iconEmpty": {
                    color: "blue-400", // Inline style for empty stars
                  },
                  "& .MuiRating-iconFilled": {
                    color: "black", // Inline style for filled stars
                  },
                }}
                value={getBusinessRating(reviewData, selectedBusiness._id) || 0}
              />
              <button className="rounded-full bg-gray-500 px-4 py-2">
                {getNumberOfBusinessReviews(reviewData, selectedBusiness._id) ||
                  0}
              </button>
            </div>
            <h2 className="mb-2 items-center truncate text-xl font-bold">
              {selectedBusiness.name || "..."}
            </h2>
            <button
          className="my-2 rounded-2xl bg-gray-500 px-6 py-3 shadow-md transition-shadow hover:shadow-lg"
          onClick={()=>{}}
        >
          Review
        </button>
          </div>
        </div>
      </div>
      <div className="flex h-1/3 w-full flex-none">
        <div
          className="p-2 h-full w-1/4 md:w-1/4 lg:w-1/6 xl:w-1/6 2xl: w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 9) % 10)
          }
        >
           {getBusinessTile((selectedBusinessIndex + 9) % 10, businessData)}
        </div>
        <div
          className="p-2 h-full w-1/4 bg-gray-500 md:w-1/4 lg:w-1/6 xl:w-1/6 2xl: w-1/8"
          onClick={() => handleBusinessSelection(selectedBusinessIndex)}
        >
          {getBusinessTile(selectedBusinessIndex, businessData)}
        </div>
        <div
          className="p-2 h-full w-1/4 md:w-1/4 lg:w-1/6 xl:w-1/6 2xl: w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 11) % 10)
          }
        >
          {getBusinessTile((selectedBusinessIndex + 11) % 10, businessData)}
        </div>
        <div
          className="p-2 h-full w-0/2 md:w-1/4 lg:w-1/6 xl:w-1/6 2xl: w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 12) % 10)
          }
        >
          {getBusinessTile((selectedBusinessIndex + 12) % 10, businessData)}
        </div>
        <div
          className="p-2 h-full w-0/2 lg:w-1/6 xl:w-1/6 2xl: w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 13) % 10)
          }
        >
          {getBusinessTile((selectedBusinessIndex + 13) % 10, businessData)}
        </div>
        <div
          className="p-2 h-full w-0/2 xl:w-1/6 2xl: w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 14) % 10)
          }
        >
          {getBusinessTile((selectedBusinessIndex + 14) % 10, businessData)}
        </div>
        <div
          className="p-2 h-full w-0/2 2xl:w-1/8"
          onClick={() =>
            handleBusinessSelection((selectedBusinessIndex + 15) % 10)
          }
        >
          {getBusinessTile((selectedBusinessIndex + 15) % 10, businessData)}
        </div>
      </div>
      {/* <ul>
          {businessData.map((business, index) => (
            <li key={business._id} onClick={() => handleBusinessSelection(index)} className="cursor-pointer p-2 hover:bg-blue-300">
              {business.name}
            </li>
          ))}
        </ul> */}
    </div>
  );
}

const getBusinessTile = (index, businessData) => {
  // Check if businessData is available and has items
  if (businessData.length === 0) {
    return "..."
  }

  const business = businessData[index];

  // Destructure the necessary properties from the business
  const { image_url, name, _id } = business;

  return (
    <div className="relative h-full flex">
      <img
        src={image_url}
        alt="Placeholder"
        className="absolute inset-0 h-1/2 w-full rounded-2xl object-contain"
      />
      <h2 className="relative top-1/2 h-1/2 mb-2 items-center truncate text-xl font-bold">
        {name || "..."}
      </h2>
    </div>
  );
};
