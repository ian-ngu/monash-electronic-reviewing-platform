import Rating from '@mui/material/Rating';
import ReviewReply from './ReviewReplyTile';

export default function ReviewTile({ rating, title, comment, date, image }) {
  const ownerReply = {
    reply: "Thank you for your feedback! We're glad you enjoyed your experience.",
    replyDate: "Sept 6, 2024",
  };
  

  return (
    <div className="p-4 bg-white shadow-lg rounded-lg border border-gray-200">
      <div className="flex items-center mb-2">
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
      <h2 className="text-2xl font-bold text-gray-800 mb-2 leading-tight">{title}</h2>
      {/* Comment */}
      <div className="text-base text-gray-700 mb-2 leading-relaxed">{comment}</div>
      {/* Image */}
      {image && (
        <div className="mb-4">
          <img
            src={image}
            alt="Review"
            className="max-w-full h-32 rounded-lg object-cover shadow-md"
          />
        </div>
      )}
      {/* Date */}
      <div className="text-xs text-gray-500 mb-4">
        <span className="font-semibold">Reviewed on:</span> {date}
      </div>
      <hr className="border-t border-gray-300 mb-4" />

      {/* Display owner reply if available */}
      {ownerReply && (
        <ReviewReply
          reply={ownerReply.reply}
          replyDate={ownerReply.replyDate}
        />
      )}
    </div>
  );
}
