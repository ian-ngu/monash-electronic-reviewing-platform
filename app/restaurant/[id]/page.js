"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import React from "react";
import Rating from "@mui/material/Rating";
import PlaceIcon from "@mui/icons-material/Place";
import ReviewTile from "@/app/components/ReviewTile";
import Review from "@/app/components/Review";
import LoadingSpinner from "@/app/components/LoadingSpinner";
import {
  fetchAggregatedBusinessReviews,
  fetchReviewsByBusinessId,
  fetchReviewsByFilter,
} from "@/app/api/lib/data";
import { formatDate } from "@/app/api/lib/utils";
import ProgressBarStar from "@/app/components/ProgressBarStar";

export default function Restaurant({ params }) {
  const [isLoading, setLoading] = useState(true);

  // review data
  const [reviewOpen, setOpen] = React.useState(false);
  const [reviewOrder, setReviewOrder] = useState(true); // true for descending order
  const [numberOfStars, setNumberOfStars] = useState([]);
  const [reviews, setReviews] = useState([]);

  // business data
  const [merchantData, setMerchantData] = useState([]);
  const [rating, setRating] = useState(0);
  const [numReview, setNumReview] = useState(0);
  const [reviewCounts, setReviewCounts] = useState({
    oneStar: 0,
    twoStars: 0,
    threeStars: 0,
    fourStars: 0,
    fiveStars: 0,
  });

  const handleStarRatingChange = (newValues) => {
    setNumberOfStars(newValues);
  };

  const HandleReviewOrderChange = () => {
    const newOrder = reviewOrder === true ? false : true;
    setReviewOrder(newOrder);
  };

  const handleClickOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  // fetching the merchants data
  useEffect(() => {
    axios
      .get(`/api/db/businesses/?id=${params.id}`)
      .then((response) => {
        setMerchantData(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [params.id]);

  // fetching the aggretated review data
  useEffect(() => {
    try {
      fetchAggregatedBusinessReviews(params.id).then((result) => {
        const {
          averageRating,
          numReviews,
          oneStar,
          twoStars,
          threeStars,
          fourStars,
          fiveStars,
        } = result;
        setNumReview(numReviews);
        setRating(averageRating);
        setReviewCounts({
          oneStar,
          twoStars,
          threeStars,
          fourStars,
          fiveStars,
        });
      });
    } catch (error) {
      console.log(error);
    }
  }, [params.id]);

  // fetching all the review data
  useEffect(() => {
    try {
      fetchReviewsByBusinessId(params.id).then((result) => {
        setReviews(result);
      });
      console.log(reviews);
    } catch (error) {
      console.log(error);
    }
  }, [params.id]);

  // refetching the reviews by filter
  useEffect(() => {
    try {
      fetchReviewsByFilter(params.id, reviewOrder, numberOfStars).then(
        (result) => {
          setReviews(result);
        },
      );
    } catch (error) {
      console.log(error);
    }
  }, [reviewOrder, numberOfStars]);

  if (isLoading)
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <LoadingSpinner />
      </div>
    );

  return (
    <div className="min-h-screen bg-white">
      <Review
        reviewOpen={reviewOpen}
        handleClose={handleClose}
        merchantName={merchantData.name}
        businessId={params.id}
      />
      <div className="flex flex-col p-2 md:mx-36 md:p-0">
        <div className="p-4 py-4 md:p-0 md:py-6">
          <div className="text-xl font-light text-black">
            {merchantData.campus + " > " + merchantData.name}
          </div>
        </div>
        {/* Top section - business details*/}
        <div className="flex h-auto flex-col items-start p-4 md:flex-row md:items-center md:space-x-8">
          {/* Business Image */}
          <div className="w-60">
            <img
              src={merchantData.image_url}
              alt={merchantData.name}
              className="h-full w-full rounded-lg object-contain shadow-md"
            />
          </div>

          {/* Business Details */}
          <div className="mt-4 flex-1 md:mt-0">
            {/* Business Name and Write a Review Button */}
            <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
              <h1 className="text-4xl font-bold text-black">
                {merchantData.name}
              </h1>
              <button
                className="mt-4 rounded-full border border-[#A3A8B1] px-4 py-2 text-xl text-black shadow-md transition-shadow hover:shadow-lg md:mt-0"
                onClick={handleClickOpen}
              >
                ✎ Write a review
              </button>
            </div>

            {/* Rating and Number of Reviews */}
            <div className="mb-4 flex items-center space-x-4">
              <Rating
                size="large"
                name="read-only"
                value={rating}
                precision={0.01}
                readOnly
                sx={{
                  "& .MuiRating-iconEmpty": { color: "gray" },
                  "& .MuiRating-iconFilled": { color: "black" },
                }}
              />
              <div className="text-xl text-black">
                {numReview} &nbsp;{numReview === 1 ? "Review" : "Reviews"}
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-2 text-xl text-gray-700">
              <PlaceIcon />
              <span>{merchantData.address}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex justify-center">
          <hr className="mb-4 w-[380px] border-t-2 border-gray-300 md:hidden" />
        </div>

        {/* Review section */}
        <div className="flex flex-col md:mt-16 md:flex-row md:gap-16">
          <div className="p-4 md:p-0">
            {/* review breakdown */}
            <div className="flex-1">
              <div className="mb-3 text-4xl font-bold text-black">Reviews</div>
              {/*star rating */}
              <div className="mb-6 flex">
                <div className="mr-2 text-3xl text-black">
                  {rating.toFixed(1)}
                </div>
                <Rating
                  size="large"
                  className="mr-3"
                  name="read-only"
                  value={rating}
                  precision={0.01}
                  readOnly
                  sx={{
                    "& .MuiRating-iconEmpty": {
                      color: "gray", // Inline style for empty stars
                    },
                    "& .MuiRating-iconFilled": {
                      color: "black", // Inline style for filled stars
                    },
                  }}
                />
                <div className="mr-8 text-xl font-light text-black">
                  {numReview}&nbsp;Reviews
                </div>
              </div>
              {/* Progress bar for all stars */}
              <ProgressBarStar _total={numReview} _count={reviewCounts} />
            </div>
            {/* drop down with comments */}
            <div className="flex-2"></div>
          </div>

          {/* Divider */}
          <div className="flex justify-center">
            <hr className="mb-4 w-[380px] border-t-2 border-gray-300 md:hidden" />
          </div>

          <div className="flex-1 p-4 md:mb-10 md:ml-16">
            <div className="flex flex-row items-center space-x-4">
              <button
                className="mr-8 w-[150px] rounded-full border border-[#A3A8B1] px-4 py-2 text-base font-light text-black shadow-md transition-shadow hover:shadow-lg md:text-2xl"
                onClick={HandleReviewOrderChange}
              >
                {reviewOrder ? "Newest ↓" : "Oldest ↑"}
              </button>
              {/* <MultiSelectDropDown
                selectOptions={[
                  { desc: "All ratings", itemValue: "6" },
                  { desc: "5 Stars", itemValue: "5" },
                  { desc: "4 Stars", itemValue: "4" },
                  { desc: "3 Stars", itemValue: "3" },
                  { desc: "2 Stars", itemValue: "2" },
                  { desc: "1 Stars", itemValue: "1" },
                  { desc: "0 Stars", itemValue: "0" },
                ]}
                onItemChange={handleStarRatingChange}
              /> */}
            </div>

            <div className="mt-6 max-h-[80vh] space-y-4 overflow-y-auto rounded-3xl border border-gray-300 p-6 shadow-lg">
              {reviews.length === 0 ? (
                <h1 className="text-2xl font-semibold text-gray-700">
                  Be the first to post a review for this restaurant.
                </h1>
              ) : (
                reviews.map((review, index) => (
                  <ReviewTile
                    key={index}
                    rating={review.review_rating}
                    title={review.review_title}
                    comment={review.review_content}
                    date={formatDate(review.createdAt)}
                    image={review.reviewImage}
                    reviewId={review._id}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
