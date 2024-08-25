"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
    IconButton,
    Dialog,
    TextField,
    Rating
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReviewTile from "./ReviewTile";

const reviewData =
{
    title: "First time trying",
    rating: 5,
    comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
}

const Reply = ({ reviewOpen, handleClose, title, rating, comment }) => {
    const [reviewContent, setReviewContent] = useState([]);
    const [replyContent, setReplyContent] = useState("");

    const { data: session } = useSession();

    //getting the review data assuming we get a review_id
    // useEffect(() => {
    //     axios
    //         .get(`/api/db/reviews/?id=${params.id}`)
    //         .then((response) => {
    //             setReviewContent(response.data.data);
    //         })
    //         .catch((error) => {
    //             console.log(error);
    //         });
    // }, [params.id]);

    // function handlePostReply() {
    //     if (session === null) {
    //       alert("You must be logged in to reply to a review");
    //       return;
    //     } else {
    //       const customer_id = session.user.id;
    //       console.log(customer_id);
    //       const business_id = businessId;
    //       // post review to backend
    //       axios.post("/api/db/replies", {
    //         review_id,
    //         reply_content
    //       });
    //       // clear the reply fields
    //       setReplyContent("");
    //       handleClose();
    //       window.location.reload();
    //     }
    //   }

    return (
        <Dialog
            open={reviewOpen}
            onClose={handleClose}
            fullWidth
            maxWidth="md"
            sx={{
                "& .MuiDialog-paper": {
                    height: "600px",
                    maxHeight: "600px",
                    border: "1px solid black",
                    borderRadius: "20px",
                    position: 'relative'
                },
            }}
        >
            <div className="overflow-auto bg-white p-10 text-black">
                <div className="mb-3" style={{ display: "flex", alignItems: "center" }}>
                    <h2 className="items-center text-3xl font-bold">
                        Reply to ___
                    </h2>
                    <IconButton style={{ marginLeft: "auto" }} onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </div>
                {/* <h2 className="mb-1 items-center text-xl font-bold ">
                    Review Content
                </h2> */}
                <div className="mb-4 border border-[#bdbdbd] rounded-[20px] max-h-60 overflow-y-auto p-4">
                    <div className="mb-1 ml-2 items-center text-xl font-bold ">
                        {reviewData.title}
                    </div>
                    <Rating
                        value={reviewData.rating}
                        precision={0.5}
                        size="large"
                        sx={{ fontSize: "2.5rem" }}
                    />
                    <div className='ml-2'>
                        {reviewData.comment}
                    </div>
                </div>
                <h2 className="mb-1 items-center text-xl font-bold">
                    Write your reply
                </h2>
                <div className="mb-4">
                    <TextField
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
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
                    ></TextField>
                </div>
                <div style={{
                    textAlign: "right",
                    position: 'absolute',
                    bottom: '40px', // Adjust as needed for spacing
                    right: '40px'
                }}>
                    <button
                        className="font-Semi-bold rounded-full px-3 py-1 hover:bg-gray-200"
                        style={{ border: "2px solid #8d8b8b" }}
                    // onClick={handlePostReply}
                    >
                        Submit Reply
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default Reply;
