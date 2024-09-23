"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { fetchReviewsByUserId } from "../api/lib/data";
import LoadingSpinner from "@/app/components/LoadingSpinner";
import UserReviewTile from "../components/UserReviewTile";
import Review from "@/app/components/Review";

export default function Reviews() {
  const { data: session, status } = useSession();
  const [reviewOpen, setOpen] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [reviewOrder, setReviewOrder] = useState(true); // true for descending order
  const [currentReview, setCurrentReview] = useState({});

  const handleClose = () => setOpen(false);

  const handleEditReviewOpen = (review) => {
    setCurrentReview(review);
    setOpen(true);
  }

  const HandleReviewOrderChange = () => {
    const newOrder = reviewOrder === true ? false : true;
    setReviewOrder(newOrder);
  };

  // refetching the reviews by user id when the review order changes
  useEffect(() => {
    try {
        fetchReviewsByUserId(session.user.id, reviewOrder).then(result => {
        setLoading(false);
        setReviews(result);
      })
    } catch (error) {
      console.log(error);
    }
  }, [reviewOrder, session]);


  if (isLoading) {
    return (
      <div className="mt-8 flex justify-center h-[80vh] items-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen px-4 py-6 md:px-32 md:py-10">
      <Review
        reviewOpen={reviewOpen}
        handleClose={handleClose}
        edit = {true}
        review = {currentReview}
        merchantName={""}
        businessId={""}
      />
      <div className="flex flex-col flex-grow gap-6">
        {/* Reviews List */}
        <div className="flex flex-col flex-grow">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">Your Reviews</h1>
            <div className="flex-grow"></div>
              <button
                className="mr-8 rounded-full w-[150px] border border-black px-4 py-2 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg"
                onClick={HandleReviewOrderChange}
              >
                {reviewOrder ? "Newest ↓" : "Oldest ↑"}
              </button>

          </div>

          {/* Reviews */}
          <div className="flex flex-col flex-grow py-4 px-6 shadow-lg rounded-3xl border border-gray-300 overflow-y-auto ${customScrollBar}">
            {/* Single review */}
            {reviews ? (
                reviews.map((review) => (
                  <UserReviewTile 
                    key={review.id || review._id || review.createdAt}  // Use a unique key like ID or createdAt
                    review={review}
                    handleEditReviewOpen={handleEditReviewOpen}
                  />
                ))
              ) : (
                null
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
