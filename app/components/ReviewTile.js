import Rating from "@mui/material/Rating";
import ReviewReply from "./ReviewReplyTile";
import ReviewImage from "./ReviewImage";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ReviewTile({
  rating,
  title,
  comment,
  date,
  image,
  reviewId,
}) {
  const [ownerReply, setOwnerReply] = useState(null);

  useEffect(() => {
    axios
      .get(`/api/db/replies/?reviewId=${reviewId}`)
      .then((response) => {
        setOwnerReply(response.data.data);
      })
      .catch((error) => {});
  }, []);

  return (
    <div className="flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-lg md:w-[1000px]">
      <div className="mb-2 flex items-center">
        {/* Rating */}
        <Rating
          size="large"
          name="read-only"
          precision={0.01}
          readOnly
          sx={{
            "& .MuiRating-iconEmpty": { color: "lightgray" },
            "& .MuiRating-iconFilled": { color: "#fbbf24" }, // Yellow color for filled stars
          }}
          value={rating}
        />
      </div>
      {/* Title */}
      <h2 className="mb-2 text-2xl font-bold leading-tight text-gray-800">
        {title}
      </h2>
      {/* Comment */}
      <p className="mb-2 break-words text-base leading-relaxed text-gray-700">
        {comment}
      </p>
      {/* Image */}
      {image && (
        <div className="mb-4">
          <ReviewImage src={image} alt="Review Image" />
        </div>
      )}
      {/* Date */}
      <div className="mb-4 text-xs text-gray-500">
        <span className="font-semibold">Reviewed on:</span> {date}
      </div>
      <hr className="mb-4 border-t border-gray-300" />

      {/* Display owner reply if available */}
      {ownerReply && (
        <ReviewReply
          reply={ownerReply.reply_content}
          replyDate={ownerReply.createdAt}
        />
      )}
    </div>
  );
}
