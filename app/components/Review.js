"use client";
import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { TextField, Rating, Button, Card } from '@mui/material';

const Review = () => {
    const [rating, setRating] = useState(0);

    const handleRatingChange = (event, newValue) => {
        setRating(newValue);
    };

    return (
        <div className="bg-white text-black p-7 w-[65%] h-[30%] rounded-3xl border border-black overflow-auto">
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
            <div className='mb-1'>
                <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large" sx={{ fontSize: '2.5rem' }} />
            </div>
            <h2 className="text-xl font-bold mb-1 items-center">Write your review</h2>
            <div className='mb-3'>
                <TextField variant='outlined' size='small' multiline rows={4} fullWidth InputProps={{
                    sx: {
                        borderRadius: '20px', // Adjust the border radius to make it more rounded
                    },
                }}></TextField>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <h2 className="text-xl font-bold mb-1">Add photos</h2>
                <h1 className="text-xs" style={{ marginLeft: '8px' }}>(Optional)</h1>
            </div>

            <div className='mb-4'>
                <Card sx={{
                    width: '100%',
                    height: '100px',
                    // display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: '1.5px dashed grey',
                    // position: 'relative',
                    // overflow: 'hidden', //Ensures that any content that overflows the bounds of the card is hidden.
                    boxShadow: 'none',
                    borderRadius: '20px'
                }}>

                </Card>
            </div>
            <div style={{ textAlign: 'right' }}>
                <Button
                    sx={{
                        backgroundColor: 'white',
                        border: '1px solid #a2a4a4',
                        borderRadius: '9999px',
                        padding: '4px 16px',
                        color: 'Black',
                        textTransform: 'none',
                        // fontWeight: 600,
                    }}
                >
                    Submit Review
                </Button>
            </div>

        </div>)
};

export default Review;