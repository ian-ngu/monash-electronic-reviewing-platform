"use client";
import React, { useState, useEffect, useRef } from "react";
import MerchantTile from "@/app/components/MerchantTile";
import { useSession } from "next-auth/react";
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
      fetchBusinessesByCampus(params.id).then((result) =>
      (setBusinessData(result), setLoading(false))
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

  return (
    <div className="min-h-screen bg-white">
      <Review />
      <div className="container mx-auto p-4">
        <div className="ml-4 p-4">
          <div className="text-3xl font-bold text-black">
            {params.id} Merchants
          </div>
        </div>
        
        {isLoading ? (
            <div className="flex h-screen flex-col items-center pt-12">
                <LoadingSpinner />
            </div>
            ) : (<div className="flex flex-wrap">
            <div className="flex flex-wrap gap-4">
                {businessData.map((merchant, index) => {
                const rating = getBusinessRating(reviewData, merchant._id);
                const reviews = getNumberOfBusinessReviews(reviewData, merchant._id);
                console.log(reviews);
                return (
                    <div key={index} className="w-fit p-4">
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
            </div>
            )}
      </div>
    </div>
  );
}
