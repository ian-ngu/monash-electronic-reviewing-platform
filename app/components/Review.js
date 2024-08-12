"use client";
import React, { useState } from 'react';
// import { useDropzone } from 'react-dropzone';
import { TextField, Rating, Button, Card, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Review = () => {
    const [rating, setRating] = useState(0);

    const [reviewOpen, setOpen] = React.useState(true);

    const handleClose = () => {
        setOpen(false);
    };

    const handleRatingChange = (event, newValue) => {
        setRating(newValue);
    };

    return (
        <div className="bg-white text-black p-10 pt-0 overflow-auto">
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
                <Card sx={{
                    width: '100%',
                    height: '100px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: '1.5px dashed grey',
                    boxShadow: 'none',
                    borderRadius: '20px'
                }}>

                </Card>
            </div>
            {/* potentially add the pictures uploaded here */}
            <div></div>
            <div style={{ textAlign: 'right' }}>
                <Button
                    sx={{
                        backgroundColor: 'white',
                        border: '1px solid #a2a4a4',
                        borderRadius: '9999px',
                        padding: '4px 16px',
                        color: 'Black',
                        textTransform: 'none',
                    }}
                >
                    Submit Review
                </Button>
            </div>
        </div>)
};

export default Review;