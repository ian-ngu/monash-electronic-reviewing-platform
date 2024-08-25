import React from "react";
import Rating from "@mui/material/Rating";
import ShortReviewTile from "./ShortenedReviewTile";

const reviewsData = [
  {
    rating: 5,
    date: "Feb 2024",
    comment: "Great Food!",
  },
  {
    rating: 4,
    date: "Jan 2024",
    comment: "Convenient and fast",
  },
  {
    rating: 3,
    date: "Aug 2023",
    comment: "Nachos weren't hot",
  },
];

const BusinessTile = ({ business }) => {
  return (
    <div className="mx-auto mb-4 flex max-w-screen-md flex-col rounded-2xl border border-gray-400 p-4 lg:max-w-screen-lg xl:max-w-screen-xl">
      <div className="flex flex-col lg:flex-row">
        {/* Logo image */}
        <div className="h-80 w-80 flex-shrink-0 overflow-hidden rounded-lg bg-white lg:mr-4">
          <img
            src={business.image_url}
            alt={business.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-4 flex flex-1 flex-col lg:mt-0">
          <div className="mb-2 flex flex-col lg:flex-row lg:items-start">
            {/* Business name */}
            <div className="whitespace-nowrap text-2xl font-bold text-black lg:mr-4">
              {business.name}
            </div>
            <div className="mt-2 flex items-center lg:mt-0">
              <Rating
                className="mr-1"
                name="read-only"
                value={3}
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
              <div className="mr-2 mt-2 rounded-3xl border border-gray-300 px-3 text-lg font-light text-black lg:mt-0">
                <p>50</p>
              </div>
            </div>
            {/* Number of ratings */}

            {/* Address */}
            <div className="ml-auto mt-2 text-lg font-light text-black lg:mt-0">
              <p>{business.address}</p>
            </div>
          </div>
          {/* Reviews */}
          <div className="flex flex-col rounded-lg border border-gray-300 lg:flex-row items-start lg:items-start mt-2">
            <div className="flex-1  p-2 mb-2 lg:mb-0">
              {reviewsData.map((review, index) => (
                <ShortReviewTile
                  key={index}
                  rating={review.rating}
                  comment={review.comment}
                  date={review.date}
                />
              ))}
            </div>
            <button className="m-2 rounded-full bg-white border border-gray-300 px-4 py-2 shadow-md transition-shadow hover:shadow-lg">
              Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessTile;
