import Rating from "@mui/material/Rating";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ReviewTile({ review, i, handleEditReviewOpen }) {
  const [replyOpen, setReplyOpen] = useState(false); // To check if reply exists
  const [reply, setReply] = useState(""); // Stores reply data

  useEffect(() => {
    // Fetch reply data for the review
    axios
      .get(`/api/db/replies/?reviewId=${review._id}`)
      .then((response) => {
        if (response.data.data) {
          setReply(response.data.data); // Assuming one reply per review
          setReplyOpen(true); // Reply exists
        }
      })
      .catch((error) => {
        console.error("Error fetching replies:", error);
      });
  }, [review._id]);

  const formatDate = (date) => {
    const options = { month: "2-digit", year: "2-digit" };
    return new Intl.DateTimeFormat("en-US", options).format(new Date(date));
  };

  return (
    <div className="flex flex-col w-full p-6 mb-4 bg-white shadow-md rounded-lg border border-gray-300">
      Business name here 
      <div className="flex items-start gap-4 mb-4">
        <AccountCircleIcon sx={{ width: 50, height: 50 }} />
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg text-gray-800">{review.review_title}</p>
            <span className="text-gray-500 text-sm">{formatDate(review.createdAt)}</span>
          </div>
          <div className="mt-1">
            <Rating
              size="small"
              name="read-only"
              value={review.review_rating}
              precision={0.1}
              readOnly
            />
            <span className="ml-2 text-gray-600 font-semibold">
              {review.review_rating}/5
            </span>
          </div>
        </div>
      </div>

      <div className="pl-14 mb-4">
        <p className="text-gray-700 text-sm">{review.review_content}</p>
      </div>

      <button
        className="text-sm h-10 w-full md:w-[20%] ml-auto bg-blue-100 text-blue-700 rounded-lg border border-blue-300 transition hover:bg-blue-200"
        onClick={() => handleEditReviewOpen(review)}
      >
        Edit Review
      </button>

      {/* Reply Section */}
      {replyOpen && (
        <div className="pl-14 mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="font-bold text-gray-600 mb-2">Owner Reply:</p>
          <p className="text-gray-800">{reply.reply_content}</p>
          <span className="text-gray-500 text-xs">{formatDate(reply.createdAt)}</span>
        </div>
      )}
    </div>
  );
}
