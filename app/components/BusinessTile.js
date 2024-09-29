"use client";
import React from "react";
import Rating from "@mui/material/Rating";
import ShortReviewTile from "./ShortenedReviewTile";
import Review from "./Review";
import PlaceIcon from "@mui/icons-material/Place";
import { useEffect, useState } from "react";
import {
  fetchAggregatedBusinessReviews,
  fetchReviewsByBusinessId,
} from "@/app/api/lib/data";
import { formatDate } from "@/app/api/lib/utils";

const BusinessTile = ({ business }) => {
  const [reviewOpen, setOpen] = React.useState(false);
  const [rating, setRating] = useState(0);
  const [numReview, setNumReview] = useState(0);
  const [reviews, setReviews] = useState([]);

  const handleClickOpen = (e) => {
    setOpen(true);
    e.stopPropagation();
  };

  const handleClose = (e) => {
    setOpen(false);
  };

  useEffect(() => {
    try {
      fetchAggregatedBusinessReviews(business._id).then((result) => {
        console.log(result);
        const { averageRating, numReviews } = result;
        setNumReview(numReviews);
        setRating(averageRating);
      });
    } catch (error) {
      console.log(error);
    }
  }, [business._id]);

  useEffect(() => {
    try {
      fetchReviewsByBusinessId(business._id).then((result) => {
        setReviews(result.slice(0, 3));
      });
    } catch (error) {
      console.log(error);
    }
  }, [business._id]);

  return (
    <div>
      <div
        className="mx-4 mb-4 flex max-w-screen-md cursor-pointer flex-col rounded-2xl border border-gray-300 p-4 shadow-lg lg:max-w-screen-lg xl:max-w-screen-xl"
        onClick={() => {
          window.location.href = "/restaurant/" + business._id;
        }}
      >
        <div className="flex flex-col lg:flex-row">
          {/* Logo image */}
          <div className="h-80 w-80 flex-shrink-0 overflow-hidden rounded-lg bg-white lg:mr-4">
            <img
              src={business.image_url}
              alt={business.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="mt-4 flex flex-1 flex-col lg:mt-0">
            <div className="mb-2 flex flex-col md:gap-40 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex flex-col md:flex-row">
                {/* Business name */}
                <div className="max-w-[500px] whitespace-nowrap text-2xl font-bold text-black lg:mr-4">
                  {business.name}
                </div>
                <div className="mt-2 flex items-center lg:mt-0">
                  <Rating
                    className="mr-1"
                    name="read-only"
                    value={rating}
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
                  />
                  {/* Number of ratings */}
                  <div className="mr-2 mt-2 rounded-3xl border border-gray-300 px-3 text-lg font-light text-black lg:mt-0">
                    <p>{numReview}</p>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="mt-2 flex gap-2 text-lg font-light text-black lg:mt-0">
                <PlaceIcon />
                <p>{business.address}</p>
              </div>
            </div>
            {/* Reviews */}
            <div className="mt-2 flex flex-col items-start rounded-lg border border-gray-300 lg:flex-row lg:items-start">
              <div className="flex-1 p-2 lg:mb-0">
                {reviews.length === 0 ? (
                  <h1 className="p-2 text-xl font-semibold text-gray-700">
                    No reviews for this restaurant.
                  </h1>
                ) : (
                  reviews.map((review, index) => (
                    <ShortReviewTile
                      key={index}
                      rating={review.review_rating}
                      title={review.review_title}
                      date={formatDate(review.createdAt)}
                    />
                  ))
                )}
              </div>
              <button
                className="m-2 rounded-full border border-gray-300 bg-white px-4 py-2 shadow-md transition-shadow hover:shadow-lg"
                onClick={handleClickOpen}
              >
                Review
              </button>
            </div>
          </div>
        </div>
      </div>
      <Review
        reviewOpen={reviewOpen}
        handleClose={handleClose}
        merchantName={business.name}
        businessId={business._id}
      />
    </div>
  );
};

export default BusinessTile;
