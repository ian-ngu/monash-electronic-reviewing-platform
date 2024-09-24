"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { TextField, Rating, IconButton, Dialog } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import ImageUpload from "./ImageUpload";

<<<<<<< HEAD
const MAX_REVIEW_CHARACTERS = 600,
  MAX_TITLE_CHARACTERS = 105;

const Review = ({ reviewOpen, handleClose, merchantName, businessId }) => {
=======
const Review = ({
  reviewOpen,
  handleClose,
  edit,
  review,
  merchantName,
  businessId,
}) => {
>>>>>>> 4ccb1ae88055c2dd8bb57d0a6f21051f33a5cebc
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewContent, setReviewContent] = useState("");
  const [reviewImage, setReviewImage] = useState(null);
  const [isSubmitDisabled, setSubmitDisabled] = useState(true);

  // validate the review fields, enable submit button if all fields are filled
  useEffect(() => {
    if (
      reviewRating > 0 &&
      reviewTitle.length > 0 &&
      reviewContent.length > 0
    ) {
      setSubmitDisabled(false);
    } else {
      setSubmitDisabled(true);
    }
  }, [reviewRating, reviewTitle, reviewContent]);

  // if is edit, set the review fields to the current review
  useEffect(() => {
    if (edit) {
      setReviewRating(review.review_rating);
      setReviewTitle(review.review_title);
      setReviewContent(review.review_content);
      setReviewImage(review.reviewImage);
    }
  }, [edit, review]);

  const { data: session } = useSession();

  const handleRatingChange = (event, newValue) => {
    setReviewRating(newValue);
  };

  const handleOnUpload = (isUploading) => {
    setSubmitDisabled(isUploading);
  };

  const handleUploadComplete = (url) => {
    // Store the image URL in state
    setReviewImage(url);
  };

  // function to handle editing a review
  function handleEditReview() {
    if (session === null) {
      alert("You must be logged in to edit a review");
      return;
    } else {
      const customer_id = session.user.id;
      const review_id = review._id;
      // update review in backend
      axios.put("/api/db/reviews", {
        customer_id,
        reviewTitle,
        reviewContent,
        reviewRating,
        reviewImage,
        review_id,
      });
      // clear the review fields
      setReviewRating(0);
      setReviewTitle("");
      setReviewContent("");
      setReviewImage(null);
      // close the review dialog and refresh
      handleClose();
      window.location.reload();
    }
  }

  // function to handle submitting a new review
  function handlePostReview() {
    if (session === null) {
      alert("You must be logged in to post a review");
      return;
    } else {
      const customer_id = session.user.id;
      console.log(customer_id);
      const business_id = businessId;
      // post review to backend
      axios.post("/api/db/reviews", {
        customer_id,
        reviewTitle,
        reviewContent,
        reviewRating,
        reviewImages,
        business_id,
        reviewImage,
      });
      // clear the review fields
      setReviewRating(0);
      setReviewTitle("");
      setReviewContent("");
      setReviewImage(null);
      // close the review dialog and refresh
      handleClose();
      window.location.reload();
    }
  }

  return (
    <Dialog
      open={reviewOpen}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      sx={{
        "& .MuiDialog-paper": {
          height: "auto",
          maxHeight: "vh",
          border: "1px solid black",
          borderRadius: "20px",
        },
      }}
    >
      <div className="h-auto overflow-auto bg-white p-6 text-black md:p-10">
        <div className="mb-3" style={{ display: "flex", alignItems: "center" }}>
          {edit ? (
            <h2 className="items-center text-3xl font-bold">Edit Review</h2>
          ) : (
            <h2 className="items-center text-3xl font-bold">
              How was {merchantName}?
            </h2>
          )}
          <IconButton style={{ marginLeft: "auto" }} onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </div>

        <h2 className="mb-1 items-center text-xl font-bold">
          Give your review a title
        </h2>
        <div className="mb-3">
          <TextField
            value={reviewTitle}
            onChange={(e) => setReviewTitle(e.target.value)}
            variant="outlined"
            multiline
            rows={1}
            size="small"
            fullWidth
            InputProps={{
              sx: {
                borderRadius: "20px",
              },
            }}
            inputProps={{ maxLength: MAX_TITLE_CHARACTERS }}
          />
        </div>
        <h2 className="mb-1 items-center text-xl font-bold">
          Rate your Experience
        </h2>
        <div className="mb-1">
          <Rating
            value={reviewRating}
            precision={0.5}
            onChange={handleRatingChange}
            size="large"
            sx={{ fontSize: "2.5rem" }}
          />
        </div>
        <h2 className="mb-1 items-center text-xl font-bold">
          Write your review
        </h2>
        <div className="mb-3">
          <TextField
            value={reviewContent}
            onChange={(e) => setReviewContent(e.target.value)}
            variant="outlined"
            size="small"
            multiline
            rows={4}
            fullWidth
            InputProps={{
              sx: {
                borderRadius: "20px", // Adjust the border radius to make it more rounded
              },
            }}
            inputProps={{ maxLength: MAX_REVIEW_CHARACTERS }}
          />
          <div className="flex justify-end">
            <p className="text-sm">
              {MAX_REVIEW_CHARACTERS - reviewContent.length} characters
              remaining.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <h2 className="mb-1 text-xl font-bold">Add photos</h2>
          <h1 className="text-xs" style={{ marginLeft: "8px" }}>
            (Optional)
          </h1>
        </div>

        <div className="mb-4">
          {/* <ImageDrop></ImageDrop> */}
          {edit && review.reviewImage ? (
            <ImageUpload
              onUploading={handleOnUpload}
              onUploadComplete={handleUploadComplete}
              imageUrl={reviewImage}
            />
          ) : (
            <ImageUpload
              onUploading={handleOnUpload}
              onUploadComplete={handleUploadComplete}
            />
          )}
        </div>
        <div></div>
        <div style={{ textAlign: "right" }}>
          {edit ? (
            <Button
              className={`font-Semi-bold rounded-full border-2 px-3 py-1 ${isSubmitDisabled ? "cursor-not-allowed border-gray-400 bg-gray-300 text-gray-600" : "hover:bg-gray-200"}`}
              style={{ border: "2px solid #8d8b8b" }}
              onClick={handleEditReview}
              disabled={isSubmitDisabled}
            >
              Update Review
            </Button>
          ) : (
            <button
              className={`font-Semi-bold rounded-full border-2 px-3 py-1 ${isSubmitDisabled ? "cursor-not-allowed border-gray-400 bg-gray-300 text-gray-600" : "hover:bg-gray-200"}`}
              style={{ border: "2px solid #8d8b8b" }}
              onClick={handlePostReview}
              disabled={isSubmitDisabled}
            >
              Submit Review
            </button>
          )}
          {/* Submit Review Button */}
        </div>
      </div>
    </Dialog>
  );
};

export default Review;
