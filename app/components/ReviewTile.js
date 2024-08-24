import Rating from '@mui/material/Rating';

export default function ReviewTile({ rating, comment, date }) {
  return (
    <div className="p-2">
      <div className="flex mb-1">
        <Rating 
            size="large"
            className="mr-3"
            name="read-only"
            precision={0.01}
            readOnly
            sx={{
              "& .MuiRating-iconEmpty": {
                color: "gray", // Inline style for empty stars
              },
              "& .MuiRating-iconFilled": {
                color: "black", // Inline style for filled stars
              },
            }}
          value={rating}
        />
      </div>
      <div className="text-lg text-gray-800 mb-1">
        {comment}
      </div>
      <div className="text-sm text-gray-500">
        {date}
      </div>
    </div>
  );
}
