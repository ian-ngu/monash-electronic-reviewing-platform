"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import {
    TextField,
    Rating,
    Button,
    Card,
    IconButton,
    Dialog,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ImageDrop from "./ImageDrop";
import axios from "axios";

const Review = ({ reviewOpen, handleClose, comment }) => {
    const [replyContent, setReplyContent] = useState("");


    return (
        <Dialog
            open={reviewOpen}
            onClose={handleClose}
            fullWidth
            maxWidth="md"
            sx={{
                "& .MuiDialog-paper": {
                    height: "700px",
                    maxHeight: "vh",
                    border: "1px solid black",
                    borderRadius: "20px",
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

                <h2 className="mb-1 items-center text-xl font-bold">
                    Review content
                </h2>
                <div className="mb-3 border border-black">
                    {comment}
                </div>

                <div style={{ textAlign: "right" }}>
                    <button
                        className="font-Semi-bold rounded-full px-3 py-1 hover:bg-gray-200"
                        style={{ border: "2px solid #8d8b8b" }}
                    >
                        Submit Reply
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default Review;
