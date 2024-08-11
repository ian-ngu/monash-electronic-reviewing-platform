"use client";
import React, { useState } from 'react';
import { TextField, Rating, Box, Grid, Dialog } from '@mui/material';

const Review = () => {
    const [rating, setRating] = useState(0);

    const handleRatingChange = (event, newValue) => {
        setRating(newValue);
    };

    // return (
    //     <Grid
    //         container
    //         spacing={2}
    //         sx={{

    //             width: '70vh',
    //             height: '70vh',
    //             border: '2px solid black', // Full border property with width, style, and color
    //             borderRadius: '20px',
    //             padding: '20px',
    //             justify: 'center',
    //             margin: 'auto' // Horizontally center the grid
    //         }}
    //     >
    //         {/* <Grid item xs={12}> */}
    //         <div className="text-3xl font-bold text-black">How was ___?</div>
    //         {/* </Grid> */}
    //         {/* <Grid item xs={12}> */}
    //         <div className="text-2xl font-bold text-black">Rate your experience</div>
    //         {/* </Grid> */}
    //         <Grid item xs={12}>
    //             <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large" />
    //         </Grid>
    //         <Grid item xs={12}>
    //             <div className="text-2xl font-bold text-black">Write your review</div>
    //         </Grid>
    //         <Grid item xs={12}>
    //             <TextField variant='outlined' fullWidth></TextField>
    //         </Grid>
    //     </Grid>
    // );


    return (
        <div className="bg-white text-black p-7 w-[70%] rounded-3xl border border-black">
            <h2 className="text-3xl font-bold mb-3 items-center">How was ____?</h2>
            <h2 className="text-xl font-bold mb-1 items-center">Rate your Experience</h2>
            <div className='mb-2'>
                <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large" sx={{ fontSize: '2.5rem' }} />
            </div>
            <h2 className="text-xl font-bold mb-1 items-center">Write your review</h2>

            <button className=" bg-gray-300 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow">Review</button>
        </div>)
};

export default Review;