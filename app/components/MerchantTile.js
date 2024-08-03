import React from 'react';
import Rating from '@mui/material/Rating';

const MerchantTile = ({ imageUrl, name, rating, reviews }) => {
    return (
      <div className="bg-blue-400 text-black p-4 w-48 rounded-lg">
        <div className="w-40 h-40 mb-2 rounded-lg overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-fit"
        />
      </div>
        <h2 className="text-lg font-bold mb-1">{name}</h2>
        <div className="mb-1 flex">
            <Rating name="read-only" value={rating} precision={0.01} readOnly />
        </div>
        <p>Reviews: {reviews}</p>
      </div>
    );
  };
  
export default MerchantTile;