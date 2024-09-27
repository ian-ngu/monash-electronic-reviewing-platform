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
      });
  }, [review.business_id]);

  return (
    <div className="flex w-full flex-col rounded-lg border border-gray-300 bg-white p-6 shadow-md">
      <div className="mb-4">
        <Link href={`/restaurant/${business._id}`}>
          <p className="text-xl font-semibold text-slate-700 hover:underline">
            Merchant: {business.name}
          </p>
        </Link>
      </div>
      <div className="mb-4 flex items-start gap-4">
        {/* user profile image */}
        {session ? (
          <img
            src={session.user.image}
            alt="profile"
            className="rounded-full object-contain"
            width={40}
            height={40}
          />
        ) : null}
        <div className="flex w-full flex-col">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <p className="text-lg font-bold text-gray-800 md:max-w-[800px]">
              {review.review_title}
            </p>
            <div className="text-sm text-gray-500 md:mb-4">
              <span className="font-semibold">Posted on:</span>{" "}
              {formatDate(review.createdAt)}
            </div>
          </div>
          <div className="flex items-center">
            <Rating
              size="small"
              name="read-only"
              value={review.review_rating}
              precision={0.1}
              readOnly
            />
            <span className="ml-2 font-semibold text-gray-600">
              {review.review_rating}/5
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4 pl-14">
        <p className="line-clamp-3 break-words text-sm text-gray-700 md:line-clamp-4">
          {review.review_content}
        </p>
      </div>

      <button
        className="ml-auto h-10 w-full rounded-lg border border-blue-300 bg-blue-100 text-sm text-blue-700 transition hover:bg-blue-200 md:w-[20%]"
        onClick={() => handleEditReviewOpen(review)}
      >
        Edit Review
      </button>

      {/* Reply Section */}
      {replyOpen && (
        <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4 pl-14">
          <span className="mr-2 font-semibold text-gray-700">
            Response from owner
          </span>
          <span className="text-xs text-gray-500">
            {formatDate(reply.createdAt)}
          </span>
          <p className="text-gray-800">{reply.reply_content}</p>
        </div>
      )}
    </div>
  );
}
