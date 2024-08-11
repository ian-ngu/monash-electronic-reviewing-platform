"use client";
import React, { useState } from 'react';
import { TextField, Rating, Button } from '@mui/material';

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
            <h2 className="text-xl font-bold mb-1 items-center">Give your review a title</h2>
            <div className='mb-3'>
                <TextField variant='outlined' multiline rows={1} size='small' fullWidth InputProps={{
                    sx: {
                        borderRadius: '20px', // Adjust the border radius to make it more rounded
                    },
                }}></TextField>
            </div>
            <h2 className="text-xl font-bold mb-1 items-center">Rate your Experience</h2>
            <div className='mb-3'>
                <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large" sx={{ fontSize: '2.5rem' }} />
            </div>
            <h2 className="text-xl font-bold mb-1 items-center">Write your review</h2>
            <div className='mb-3'>
                <TextField variant='outlined' multiline rows={4} fullWidth InputProps={{
                    sx: {
                        borderRadius: '20px', // Adjust the border radius to make it more rounded
                    },
                }}></TextField>
            </div>
            <h2 className="text-xl font-bold mb-4 items-center">Add photos</h2>
            {/* 
            <button className="bg-white border border-gray-350 px-4 py-1 rounded-full shadow-md hover:shadow-lg transition-shadow">
                Submit Review
            </button> */}
            <div>
                <Button
                    sx={{
                        backgroundColor: 'white',
                        border: '1px solid #a2a4a4',
                        borderRadius: '9999px',
                        padding: '4px 16px',
                        color: 'Black',
                        textTransform: 'none',
                        fontWeight: 500,
                        marginLeft: 'auto'
                    }}
                >
                    Submit Review
                </Button>
            </div>

        </div>)
};

export default Review;