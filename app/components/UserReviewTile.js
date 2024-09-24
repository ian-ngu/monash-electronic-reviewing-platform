import Rating from "@mui/material/Rating";
import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { formatDate } from "@/app/api/lib/utils";
import { useSession } from "next-auth/react";

export default function ReviewTile({ review, i, handleEditReviewOpen }) {
  const { data: session, status } = useSession();
  const [replyOpen, setReplyOpen] = useState(false); // To check if reply exists
  const [reply, setReply] = useState(""); // Stores reply data
  const [business, setBusiness] = useState("");

  // Fetch reply data for the review
  useEffect(() => {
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

  // fetch business data
  useEffect(() => {
    axios
      .get(`/api/db/businesses/?id=${review.business_id}`)
      .then((response) => {
        setBusiness(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching business data:", error);
      }
    );
  }, [review.business_id]);

  return (
    <div className="flex flex-col w-full p-6 mb-4 bg-white shadow-md rounded-lg border border-gray-300">
      <div className="mb-4">
        <Link href={`/restaurant/${business._id}`}>
          <p className="text-xl font-semibold text-slate-700 hover:underline">
            Merchant: {business.name}
          </p>
        </Link>
      </div>
      <div className="flex items-start gap-4 mb-4">
        {/* user profile image */}
        {session ? (
          <img 
            src={session.user.image} 
            alt="profile"
            className="object-contain rounded-full"
            width={40}
            height={40}
          />
        ) : null}
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg text-gray-800">{review.review_title}</p>
            <div className="text-sm text-gray-500 mb-4">
              <span className="font-semibold">Reviewed on:</span> {formatDate(review.createdAt)}
            </div>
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
          <span className="font-semibold text-gray-700 mr-2">Response from owner</span>
          <span className="text-xs text-gray-500">{formatDate(reply.createdAt)}</span>
          <p className="text-gray-800">{reply.reply_content}</p>
        </div>
      )}
    </div>
  );
}
