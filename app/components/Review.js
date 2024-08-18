"use client";
import React, { useState } from 'react';
import { TextField, Rating, Button, Card, IconButton, Dialog } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageDrop from './ImageDrop';

const Review = ({ reviewOpen, handleClose, merchantName, businessId }) => {
    const [rating, setRating] = useState(0);

    const handleRatingChange = (event, newValue) => {
        setRating(newValue);
    };

    return (
        <Dialog
            open={reviewOpen}
            onClose={handleClose}
            fullWidth
            maxWidth="md"
            sx={{
                '& .MuiDialog-paper': {
                    height: '700px',
                    maxHeight: 'vh',
                    border: '1px solid black',
                    borderRadius: '20px'
                },
            }}
        >
            <div className="bg-white text-black p-10 overflow-auto">
                <div className="mb-3" style={{ display: 'flex', alignItems: 'center' }}>
                    <h2 className="text-3xl font-bold items-center">How was {merchantName}?</h2>
                    <IconButton style={{ marginLeft: 'auto' }} onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </div>

                <h2 className="text-xl font-bold mb-1 items-center">Give your review a title</h2>
                <div className='mb-3'>
                    <TextField variant='outlined' multiline rows={1} size='small' fullWidth InputProps={{
                        sx: {
                            borderRadius: '20px',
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
                    <ImageDrop></ImageDrop>
                </div>
                {/* potentially add the pictures uploaded here */}
                <div></div>
                <div style={{ textAlign: 'right' }}>
                    <button className="px-3 py-1 font-Semi-bold rounded-full hover:bg-gray-200" style={{ border: '2px solid #8d8b8b' }}>
                        Submit Review
                    </button>

                </div>
            </div>
        </Dialog>
    )
};

export default Review;