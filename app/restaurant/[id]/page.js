"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import React from "react";
import Rating from "@mui/material/Rating";
import ProgressBarClient from "@/app/components/ProgressBar";
import ReviewTile from "@/app/components/ReviewTile";
import Review from "@/app/components/Review";
import LoadingSpinner from "@/app/components/LoadingSpinner";
import { fetchAggregatedBusinessReviews, fetchReviewsByBusinessId, fetchReviewsByDate, fetchReviewsByStars } from "@/app/api/lib/data";
import { formatDate } from "@/app/api/lib/utils";
import DropDown from "@/app/components/DropDown";

export default function Restaurant({ params }) {
  const [isLoading, setLoading] = useState(true);

  // review data
  const [reviewOpen, setOpen] = React.useState(false);
  const [reviewOrder, setReviewOrder] = useState(true); // true for descending order
  const [starRating, setStarRating] = useState(6)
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


  const HandleReviewOrderChange = () => {
    const newOrder = reviewOrder === true ? false : true;
    setReviewOrder(newOrder);
  }

  const handleRatingViewChange = (rating) => {
    setStarRating(rating);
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
      fetchAggregatedBusinessReviews(params.id).then(result => {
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
        setReviewCounts({ oneStar, twoStars, threeStars, fourStars, fiveStars });
      })
    } catch (error) {
      console.log(error);
    }
  }, [params.id]);


  // fetching all the review data
  useEffect(() => {
    try {
      fetchReviewsByBusinessId(params.id).then(result => {
        setReviews(result);
      })

    } catch (error) {
      console.log(error);
    }
    // const fetchAndSortReviews = async () => {
    //   try {
    //     // Fetch reviews
    //     const result = await fetchReviewsByBusinessId(params.id);
    //     //Sort reviews based on the reviewOrder
    //     const sortedReviews = result.slice().sort((a, b) => {
    //       return reviewOrder === false
    //         ? new Date(a.createdAt) - new Date(b.createdAt)
    //         : new Date(b.createdAt) - new Date(a.createdAt);
    //     });
    //     setReviews(sortedReviews);
    //   } catch (error) {
    //     console.log("Error fetching and sorting reviews:", error);
    //   }
    // };
    // fetchAndSortReviews();
  }, [params.id]);

  // refetching the reviews by date
  useEffect(() => {
    try {
      fetchReviewsByDate(params.id, reviewOrder).then(result => {
        setReviews(result);
      })

    } catch (error) {
      console.log(error);
    }
  }, [reviewOrder]);


  useEffect(() => {
    try {
      if (starRating == 6) {
        fetchReviewsByBusinessId(params.id).then(result => {
          setReviews(result);
        })
      } else {
        fetchReviewsByStars(params.id, starRating).then((result) => {
          setReviews(result);
        });
      }
    } catch (error) {
      console.log(error);
    }
  }, [starRating]);


  // useEffect(() => {
  //   try {
  //     fetchReviewsByDate(params.id, reviewOrder).then(result => {
  //       setReviews(result);
  //     })
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }, [reviewOrder]);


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
      <div className="md:ml-16 md:mr-16">
        <div className="ml-2 p-6">
          <div className="text-xl font-light text-black">
            {merchantData.campus + " > " + merchantData.name}
          </div>
        </div>
        <div className="mb-4 ml-8 flex flex-col md:flex-row justify-between">
          <div className="text-5xl font-bold text-black">
            {merchantData.name}
          </div>
          <button
            className="mr-8 rounded-full border border-black px-4 py-2 text-2xl text-black shadow-md transition-shadow hover:shadow-lg"
            onClick={handleClickOpen}
          >
            ✎ Write a review
          </button>
        </div>
        <div className="mb-4 ml-8 flex">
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
          <div className="text-xl text-black">{numReview}&nbsp;Reviews</div>
        </div>
        <div className="ml-8">
          <div className="text-xl font-light text-black">
            ⚲ &nbsp;{merchantData.address}
          </div>
        </div>
        <div className="flex flex-col md:flex-row">
          <div className="ml-8 mt-14">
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
              {/* 5 star ratings */}
              <div className="mb-2 flex">
                <div className="text-xl font-light text-black">5 Stars</div>
                <ProgressBarClient
                  total={numReview}
                  count={reviewCounts.fiveStars}
                ></ProgressBarClient>
              </div>
              {/* 4 star ratings */}
              <div className="mb-2 flex">
                <div className="text-xl font-light text-black">4 Stars</div>
                <ProgressBarClient
                  total={numReview}
                  count={reviewCounts.fourStars}
                ></ProgressBarClient>
              </div>
              {/* 3 star ratings */}
              <div className="mb-2 flex">
                <div className="text-xl font-light text-black">3 Stars</div>
                <ProgressBarClient
                  total={numReview}
                  count={reviewCounts.threeStars}
                ></ProgressBarClient>
              </div>
              {/* 2 star ratings */}
              <div className="mb-2 flex">
                <div className="text-xl font-light text-black">2 Stars</div>
                <ProgressBarClient
                  total={numReview}
                  count={reviewCounts.twoStars}
                ></ProgressBarClient>
              </div>
              {/* 1 star ratings */}
              <div className="mb-2 flex">
                <div className="text-xl font-light text-black">
                  1 Star&nbsp;&nbsp;&nbsp;
                </div>
                <ProgressBarClient
                  total={numReview}
                  count={reviewCounts.oneStar}
                ></ProgressBarClient>
              </div>
            </div>
            {/* drop down with comments */}
            <div className="flex-2"></div>
          </div>
          <div className="ml-16 mt-16 flex-1">
            <div className="flex-row">
              <button className="mr-8 rounded-full w-[150px] border border-black px-4 py-2 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg" onClick={HandleReviewOrderChange}>
                {reviewOrder === true ? "Newest ↓" : "Oldest ↓"}
              </button>
              <DropDown
                selectOptions={[
                  { desc: "All ratings", itemValue: 6 },
                  { desc: "5 Stars", itemValue: 5 },
                  { desc: "4 Stars", itemValue: 4 },
                  { desc: "3 Stars", itemValue: 3 },
                  { desc: "2 Stars", itemValue: 2 },
                  { desc: "1 Stars", itemValue: 1 },
                  { desc: "0 Stars", itemValue: 0 }
                ]}
                onRatingChange={handleRatingViewChange}
              />

              {/* <button className="mr-8 rounded-full border border-black px-4 py-2 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg">
                All ratings ↓
              </button> */}
            </div>
            <div className="mt-6 space-y-4">
              {reviews.map((review, index) => (
                <ReviewTile
                  key={index}
                  rating={review.review_rating}
                  comment={review.review_content}
                  date={formatDate(review.createdAt)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
