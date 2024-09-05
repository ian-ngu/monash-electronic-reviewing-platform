import Rating from '@mui/material/Rating';

export default function ReviewTile({ rating, title, comment, date, image }) {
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
      {/* title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      {/* comment */}
      <div className="text-lg text-gray-800 mb-2">{comment}</div>
      {/* image */}
      {image && (
        <div className="mb-2">
          <img
            src={image}
            alt="Review"
            className="max-w-full h-32 rounded-md"
          />
        </div>
      )}
      {/* date */}
      <div className="text-sm text-gray-500">
        {date}
      </div>
      <hr className='mt-2'/>
    </div>
  );
}
