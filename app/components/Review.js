"use client";
import React, { useState } from 'react';
// import { useDropzone } from 'react-dropzone';
import { TextField, Rating, Button, Card, IconButton, Dialog } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Review = ({ reviewOpen, handleClose }) => {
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
                    height: '55vh',
                    maxHeight: '60vh',
                    border: '1px solid black',
                    borderRadius: '20px'
                },
            }}
        >
            <div className="bg-white text-black p-10 overflow-auto">
                <div className="mb-3" style={{ display: 'flex', alignItems: 'center' }}>
                    <h2 className="text-3xl font-bold items-center">How was ____?</h2>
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
            </div>
        </Dialog>
    )

    // return (
    //     <div className="bg-white text-black p-10 overflow-auto">
    //         <div className="mb-3" style={{ display: 'flex', alignItems: 'center' }}>
    //             <h2 className="text-3xl font-bold items-center">How was ____?</h2>
    //             <IconButton style={{ marginLeft: 'auto' }} onClick={handleClose}>
    //                 <CloseIcon />
    //             </IconButton>
    //         </div>

    //         <h2 className="text-xl font-bold mb-1 items-center">Give your review a title</h2>
    //         <div className='mb-3'>
    //             <TextField variant='outlined' multiline rows={1} size='small' fullWidth InputProps={{
    //                 sx: {
    //                     borderRadius: '20px',
    //                 },
    //             }}></TextField>
    //         </div>
    //         <h2 className="text-xl font-bold mb-1 items-center">Rate your Experience</h2>
    //         <div className='mb-1'>
    //             <Rating value={rating} precision={0.5} onChange={handleRatingChange} size="large" sx={{ fontSize: '2.5rem' }} />
    //         </div>
    //         <h2 className="text-xl font-bold mb-1 items-center">Write your review</h2>
    //         <div className='mb-3'>
    //             <TextField variant='outlined' size='small' multiline rows={4} fullWidth InputProps={{
    //                 sx: {
    //                     borderRadius: '20px', // Adjust the border radius to make it more rounded
    //                 },
    //             }}></TextField>
    //         </div>
    //         <div style={{ display: 'flex', alignItems: 'center' }}>
    //             <h2 className="text-xl font-bold mb-1">Add photos</h2>
    //             <h1 className="text-xs" style={{ marginLeft: '8px' }}>(Optional)</h1>
    //         </div>

    //         <div className='mb-4'>
    //             <Card sx={{
    //                 width: '100%',
    //                 height: '100px',
    //                 justifyContent: 'center',
    //                 alignItems: 'center',
    //                 border: '1.5px dashed grey',
    //                 boxShadow: 'none',
    //                 borderRadius: '20px'
    //             }}>

    //             </Card>
    //         </div>
    //         {/* potentially add the pictures uploaded here */}
    //         <div></div>
    //         <div style={{ textAlign: 'right' }}>
    //             <Button
    //                 sx={{
    //                     backgroundColor: 'white',
    //                     border: '1px solid #a2a4a4',
    //                     borderRadius: '9999px',
    //                     padding: '4px 16px',
    //                     color: 'Black',
    //                     textTransform: 'none',
    //                 }}
    //             >
    //                 Submit Review
    //             </Button>
    //         </div>
    //     </div>)
};

export default Review;