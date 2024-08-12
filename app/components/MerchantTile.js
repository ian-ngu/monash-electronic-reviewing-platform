"use client";
import React from 'react';
import Rating from '@mui/material/Rating';
import Review from './Review';
import Dialog from '@mui/material/Dialog';
import { DialogContent, DialogTitle } from '@mui/material';
import { TextField, Button, Card, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';


const MerchantTile = ({ imageUrl, name, rating, reviews }) => {
  const [reviewOpen, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };


  return (
    <div className="bg-white text-black p-4 w-48 rounded-3xl border border-black transition-transform duration-200 hover:scale-105">
      <div className="w-40 h-40 mb-2 rounded-lg overflow-hidden bg-white">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-contain"
        />
      </div>
      <h2 className="text-lg font-bold mb-1 items-center">{name}</h2>
      <div className="mb-1 flex">
        {/*displays the number rating before the stars*/}
        {/* <p className="mb-1 mr-1">{rating.toFixed(1)} </p> */}
        <Rating className='mr-1' name="read-only" value={rating} precision={0.01} readOnly
          sx={{
            '& .MuiRating-iconEmpty': {
              color: 'blue-400', // Inline style for empty stars
            },
            '& .MuiRating-iconFilled': {
              color: 'black', // Inline style for filled stars
            },
          }}
        />
        <button className="mb-1 bg-gray-300 px-2 rounded-full shadow-md hover:shadow-lg transition-shadow">
          {reviews}</button>
      </div>
      <button className=" bg-gray-300 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow" onClick={handleClickOpen}>Review</button>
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
        <DialogContent className='p-10 pb-0'>
          <div className="mb-3" style={{ display: 'flex', alignItems: 'center' }}>
            <h2 className="text-3xl font-bold items-center">How was ____?</h2>
            <IconButton style={{ marginLeft: 'auto' }}>
              <CloseIcon />
            </IconButton>
          </div>

        </DialogContent>
        <Review />
      </Dialog>
    </div >
  );
};

export default MerchantTile;