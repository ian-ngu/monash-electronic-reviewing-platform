"use client";
import React, { useState, useEffect, useRef } from 'react';
import MerchantTile from '../components/MerchantTile';
import { useSession } from "next-auth/react";
import Review from "../components/Review";
import { fetchBusinessesByCampus, fetchReviewsByBusinessId } from "@/app/api/lib/data";
import { getBusinessRating, getNumberOfBusinessReviews } from "@/app/api/lib/utils";
import { Reply } from '@mui/icons-material';

export default function Home() {
  // session data
  const { data: session } = useSession();

  // state to hold business and review data
  const [businessData, setBusinessData] = useState([]);
  const [reviewData, setReviewData] = useState([]);
  const [error, setError] = useState(null);

  // Fetch businesses and reviews on initial render
  useEffect(() => {
    try {
      fetchBusinessesByCampus("Clayton").then(result =>
        setBusinessData(result.slice(0, 10))
      );
    } catch (error) {
      setError(error);
    }
  }, []);

  useEffect(() => {
    try {
      businessData.forEach(async (business) => {
        const reviews = await fetchReviewsByBusinessId(business._id);
        setReviewData(currentReviews => [...currentReviews, ...reviews]);
      });
    } catch (error) {
      setError(error);
    }
  }, [businessData]);


  // Compute ratings for each business
  const businessDataWithRatings = businessData.map(merchant => {
    const rating = getBusinessRating(reviewData, merchant._id);
    const reviews = getNumberOfBusinessReviews(reviewData, merchant._id);
    return { ...merchant, rating, reviews };
  });

  // Sort businesses by rating in descending order
  const sortedBusinessData = businessDataWithRatings.sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-white">
      <Review></Review>
      <div className="p-6">
        <div className="text-5xl font-bold text-black">
          {session ? `Welcome Back, ${session.user.name} !` : "Welcome Back!"}
        </div>
      </div>
      <div className="ml-8">
        <div className="text-3xl font-bold text-black">Clayton Merchants</div>
      </div>
      <div className="flex flex-wrap gap-4">
        <div
          style={{ scrollbarWidth: 'none' }} // For Firefox
          className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
        >
          {/* Hides the scrollbar */}
          <style>
            {`
              .scrollbar-hidden::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          {businessData.map((merchant, index) => {
            const rating = getBusinessRating(reviewData, merchant._id);
            const reviews = getNumberOfBusinessReviews(reviewData, merchant._id);
            console.log(reviews);
            return (
              <div key={index} className="inline-block p-4">
                <MerchantTile
                  imageUrl={merchant.image_url}
                  name={merchant.name}
                  rating={rating}
                  reviews={reviews}
                  businessId={merchant._id}
                />
              </div>
            )
          })}
        </div>
      </div>
      <div className="ml-8">
        <div className="text-3xl font-bold text-black">Top Rated</div>
      </div>
      <div
        style={{ scrollbarWidth: 'none' }} // For Firefox
        className="overflow-x-scroll overflow-y-hidden whitespace-nowrap p-4 scrollbar-hidden"
      >
        {/* Hides the scrollbar */}
        <style>
          {`
            .scrollbar-hidden::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        {sortedBusinessData.map((merchant, index) => (
          <div key={index} className="inline-block p-4">
            <MerchantTile
              imageUrl={merchant.image_url}
              name={merchant.name}
              rating={merchant.rating}
              reviews={merchant.reviews}
              businessId={merchant._id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
