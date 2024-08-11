"use client";
import React, {useState} from 'react';
import Rating from '@mui/material/Rating';

const Review = () => {
    const [rating, setRating] = useState(0);

    const handleRatingChange = (event, newValue) => {
        setRating(newValue);
    };

    return <div>
        <div className="bg-white text-black p-4 w-50 rounded-3xl border border-black">
            <div>How was ___?</div>
            <div>Rate your experience</div>
            <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large">

            </Rating>
        </div>
    </div>

}

export default Review