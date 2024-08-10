import React from 'react';
import Rating from '@mui/material/Rating';

const merchantData = [
  { name: 'Guzman y Gomez', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdRa3DAeorydiNfJxiTVUitir23NKP61jqRw&s', rating: 3.8, reviews: 89, address: 'Clayton Campus, 21 Chancellors Walk, Clayton VIC 3800'},
];

export default function Restaurant() {
  return (
    <div className="min-h-screen bg-white">
      <div className="ml-16 mr-16">
        <div className="p-6 ml-2">
          <div className="text-2xl font-light text-black">
            {'Food > Clayton > ' + merchantData[0].name}
          </div>
        </div>
        <div className="flex justify-between ml-8 mb-4">
          <div className="text-7xl font-bold text-black">
            {merchantData[0].name}
          </div>
          <button className="mr-8 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow text-3xl text-black border border-black">
            ✎ Write a review
          </button>
        </div>
        <div className="ml-8 mb-2 flex">
          <Rating
            size="large"
            className="mr-3"
            name="read-only"
            value={merchantData[0].rating}
            precision={0.01}
            readOnly
            sx={{
              '& .MuiRating-iconEmpty': {
                color: 'gray', // Inline style for empty stars
              },
              '& .MuiRating-iconFilled': {
                color: 'black', // Inline style for filled stars
              },
            }}
          />
          <div className="text-2xl text-black">
            {merchantData[0].reviews}&nbsp;Reviews
          </div>
        </div>
        <div className="ml-8">
          <div className="text-2xl font-light text-black">
            ⚲ &nbsp;{merchantData[0].address}
          </div>
        </div>
        <div className='flex ml-8 mt-12'>
          {/* review breakdown */}
            <div className='flex-1'>
            <div className="text-5xl text-black font-bold">
            Reviews
          </div>
            </div>
            {/* drop down with comments */}
            <div className='flex-2'></div>
        </div>
      </div>
    </div>
  );
}
