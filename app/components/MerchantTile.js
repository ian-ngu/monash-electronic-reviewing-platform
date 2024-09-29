"use client";
import React from "react";
import Rating from "@mui/material/Rating";
import Review from "./Review";

const MerchantTile = ({ imageUrl, name, rating, reviews, businessId }) => {
  const [reviewOpen, setOpen] = React.useState(false);

  const handleClickOpen = (e) => {
    setOpen(true);
    e.stopPropagation();
  };

  const handleClose = (e) => {
    setOpen(false);
  };

  return (
    <div className="flex w-[179px] flex-col rounded-3xl border border-gray-300 bg-white p-4 text-black shadow-lg transition-transform duration-200 hover:scale-105 md:w-48">
      <div
        onClick={() => {
          window.location.href = "/restaurant/" + businessId;
        }}
      >
        <div className="mb-2 flex h-40 items-center justify-center rounded-lg bg-white">
          <img
            src={imageUrl}
            alt={name}
            className="max-h-full max-w-full rounded"
          />
        </div>
        <h2 className="mb-1 items-center truncate text-lg font-bold">{name}</h2>
        <div className="mb-1 flex">
          {/*displays the number rating before the stars*/}
          {/* <p className="mb-1 mr-1">{rating.toFixed(1)} </p> */}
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
          <button className="mb-1 rounded-full bg-gray-300 px-2 shadow-md transition-shadow hover:shadow-lg">
            {reviews}
          </button>
        </div>
        <button
          className="rounded-full bg-gray-300 px-4 py-2 shadow-md transition-shadow hover:shadow-lg"
          onClick={handleClickOpen}
        >
          Review
        </button>
      </div>
      <Review
        reviewOpen={reviewOpen}
        handleClose={handleClose}
        merchantName={name}
        businessId={businessId}
      />
    </div>
  );
};

export default MerchantTile;
