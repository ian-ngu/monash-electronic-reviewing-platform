"use client";
import React, { useState, useEffect, useRef } from "react";
import MerchantTile from "@/app/components/MerchantTile";
import Review from "@/app/components/Review";
import {
  fetchBusinessesByCampus,
  fetchReviewsByBusinessId,
} from "@/app/api/lib/data";
import {
  getBusinessRating,
  getNumberOfBusinessReviews,
} from "@/app/api/lib/utils";
import LoadingSpinner from "@/app/components/LoadingSpinner";

export default function Campus({ params }) {
  // state to hold business and review data
  const [businessData, setBusinessData] = useState([]);
  const [reviewData, setReviewData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch businesses and reviews on initial render
  useEffect(() => {
    try {
      fetchBusinessesByCampus(params.id).then(
        (result) => (setBusinessData(result),  fetchReviews(result)),
      );
    } catch (error) {
      setError(error);
    }
  }, []);

  // Fetch reviews for each business
  function fetchReviews(resultData) {
    resultData.forEach(async (business) => {
      const reviews = await fetchReviewsByBusinessId(business._id);
      setReviewData((currentReviews) => [...currentReviews, ...reviews]);
    });
    setLoading(false)
  }

  // useEffect(() => {
  //   try {
  //     businessData.forEach(async (business) => {
  //       const reviews = await fetchReviewsByBusinessId(business._id);
  //       setReviewData((currentReviews) => [...currentReviews, ...reviews]);
  //     });
  //   } catch (error) {
  //     setError(error);
  //   }
  // }, [businessData]);

  return (
    <div className="min-h-screen bg-white">
      <Review />
      <div className="flex flex-col items-center justify-center">
        <div className="my-6">
          <div className="text-3xl font-bold text-black">
            {params.id} Merchants
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-screen flex-col items-center pt-12">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-14">
            {businessData.map((merchant, index) => {
              const rating = getBusinessRating(reviewData, merchant._id);
              const reviews = getNumberOfBusinessReviews(
                reviewData,
                merchant._id,
              );
              console.log(reviews);
              return (
                <div key={index} className="w-[179px] md:w-48">
                  <MerchantTile
                    imageUrl={merchant.image_url}
                    name={merchant.name}
                    rating={rating}
                    reviews={reviews}
                    businessId={merchant._id}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
