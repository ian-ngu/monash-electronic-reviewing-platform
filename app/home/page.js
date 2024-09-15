"use client";
import React, { useState, useEffect } from "react";
import Rating from "@mui/material/Rating";
import { useSession } from "next-auth/react";
import {
  fetchBusinessesByCampus,
  fetchReviewsByBusinessId,
} from "@/app/api/lib/data";
import { motion } from "framer-motion";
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
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [error, setError] = useState(null);

  // Fetch businesses and reviews on initial render
  useEffect(() => {
    try {
      fetchBusinessesByCampus("Clayton").then((result) => {
        setBusinessData(result.slice(0, 10));
        handleBusinessSelection(result[0]);
      });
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
  const handleBusinessSelection = (business) => {
    setSelectedBusiness(business);
  };

  return (
    <div className="flex h-screen flex-col">
    {/* Selected Business Display with Banner Text */}
    <div className="relative h-3/5 bg-black flex flex-col md:flex-row overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.adsttc.com/media/images/5f35/b347/b357/655d/6f00/0030/large_jpg/1_1432_00_N555_extralarge.jpg?1597354812"
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
  
      {/* Monash E-Review Text */}
      <motion.div
        className="relative text-center md:absolute md:right-12 md:top-1/3 md:text-right mx-2"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, delay: 0.3, ease: "easeInOut" },
        }}
        viewport={{ once: true }}
      >
        <h1 className="text-2xl mt-6 font-extrabold text-white drop-shadow-lg md:text-5xl">
          Monash E-Review
        </h1>
        <p className="text-lg text-white drop-shadow-lg md:text-2xl">
          A centralised review platform for Monash vendors
        </p>
      </motion.div>
  
      {/* Selected Business Display */}
      <div
        className="relative mx-auto mt-6 h-fit w-5/6 max-w-md rounded-2xl bg-white bg-opacity-90 p-6 shadow-lg md:absolute md:left-36 md:top-4 md:w-1/3 xl:w-1/4"
      >
        {selectedBusiness && (
          <>
            {/* Business Image */}
            <div className="relative mb-4 flex h-36 md:h-60 w-full items-center justify-center overflow-hidden rounded-2xl">
              <img
                src={
                  selectedBusiness.image_url ||
                  "https://media.istockphoto.com/id/1335247217/vector/loading-icon-vector-illustration.jpg?s=612x612&w=0&k=20&c=jARr4Alv-d5U3bCa8eixuX2593e1rDiiWnvJLgHCkQM="
                }
                alt={selectedBusiness.name || "Business"}
                className="max-h-full max-w-full rounded-2xl object-cover"
              />
            </div>
  
            {/* Business Info */}
            <div className="m-2 flex-none rounded-2xl p-2">
              <div className="mb-2 flex items-center justify-between">
                {/* Rating */}
                <Rating
                  size="large"
                  name="read-only"
                  precision={0.01}
                  readOnly
                  sx={{
                    "& .MuiRating-iconEmpty": { color: "blue-400" },
                    "& .MuiRating-iconFilled": { color: "black" },
                  }}
                  value={getBusinessRating(reviewData, selectedBusiness._id) || 0}
                />
                {/* Number of Reviews */}
                <button className="rounded-full bg-gray-300 px-4 py-2 text-md md:text-lg">
                  {getNumberOfBusinessReviews(reviewData, selectedBusiness._id) || 0}{" "}
                  Reviews
                </button>
              </div>
  
              {/* Business Name */}
              <h2 className="mb-1 truncate text-md md:text-xl font-bold">
                {selectedBusiness.name || "No Name"}
              </h2>
  
              {/* Review Button */}
              <button
                className="my-2 w-full rounded-2xl bg-gray-300 px-6 py-3 shadow-md transition-shadow hover:shadow-lg text-md md:text-lg"
                onClick={() => {
                  window.location.href = "/restaurant/" + selectedBusiness._id;
                }}
              >
                View more info
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  
    {/* Scrollable Business Selection */}
    <motion.div
      className="flex h-fit overflow-x-auto p-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.3, delay: 0.3, ease: "easeInOut" },
      }}
      viewport={{ once: true }}
    >
      {businessData.map((business, index) => (
        <div
          key={business._id}
          className={`rounded-3xl mx-2 ${selectedBusiness === business ? "bg-gray-500" : ""}`}
          onClick={() => handleBusinessSelection(business)}
        >
          <BusinessTile business={business} />
        </div>
      ))}
    </motion.div>
  </div>
  
  );
}

// BusinessTile component for displaying business info
const BusinessTile = ({ business }) => {
  const { image_url, name } = business;

  return (
    <div className="w-48 h-fit flex-col rounded-3xl border border-black p-4">
      <div className="mb-2 flex h-40 w-fit items-center justify-center rounded-lg bg-white">
        <img
          src={image_url}
          alt={name}
          className="max-h-full max-w-full rounded"
        />
      </div>
      <h2 className="mb-1 items-center truncate text-lg font-bold">{name}</h2>
    </div>
  );
};
