"use client";
import { useState } from "react";
import { Box, IconButton } from '@mui/material';
import { UploadButton } from "../utils/uploadthing";
import CloseIcon from '@mui/icons-material/Close';
import { useEffect } from "react";

const ImageUpload = ({ onUploading, onUploadComplete, imageUrl }) => {
  const [imgUrl, setImgUrl] = useState(null);

  useEffect(() => {
    setImgUrl(imageUrl);
  }
  , [imageUrl]);

  const handleUploadComplete = (res) => {
    const url = res[0].url;
    setImgUrl(url);
    onUploading(false);
    if (onUploadComplete) {
      onUploadComplete(url); // Pass the image URL back to the parent
    }
  };

  const handleDelete = () => {
      setImgUrl(null);
      console.log("delete image", imgUrl);
  };

  const handleUploading = () => {
    onUploading(true); 
  };
  
  if (imgUrl) {
    return (
      <div style={{ position: 'relative', display: 'inline-block', margin: '5px' }}>
        <IconButton onClick={() => handleDelete()} className="absolute top-0 right-0">
            <CloseIcon className="text-black" />
        </IconButton>
        <img src={imgUrl} alt="Uploaded Image" style={{ height: '120px', display: 'block', opacity: 0.8, borderRadius: '5px' }}/>
      </div>
    );
  }

  return (
    <div>
      <UploadButton
        className="mt-4 ut-button:bg-blue-600 ut-button:ut-readying:bg-blue-500/50"
        endpoint="imageUploader"
        onUploadBegin={() => handleUploading()}
        onClientUploadComplete={handleUploadComplete}
        onUploadError={(error) => {
          // Do something with the error.
          alert(`ERROR! ${error.message}`);
        }}
      />
    </div>
  );
};

export default ImageUpload;
