import React, { useState } from 'react';
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ImageComponent = ({ src, alt }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';  // Disable background scroll
  };

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = '';  // Re-enable background scroll
  };

  return (
    <>
      {/* Image Thumbnail */}
      <img
        src={src}
        alt={alt}
        className="cursor-pointer max-w-full h-32 rounded-lg object-cover shadow-md"
        onClick={openModal}
      />

      {/* Modal */}
      {isOpen && (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
            onClick={closeModal}
        >
          <div className="relative">
            {/* Full Size Image */}
            <div
                 onClick={(e) => e.stopPropagation()}  // Prevent closing when clicking on the image
            >
                <img
                    src={src}
                    alt={alt}
                    className="max-w-sm md:max-w-full max-h-72 rounded-md"
                />
            </div>

            {/* Close Button */}
            <IconButton
                sx={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: 'gray',
                    color: 'black',
                    borderRadius: '50%',
                    padding: '8px',
                    '&:hover': {
                    backgroundColor: 'darkgray',
                    },
                }}
                onClick={closeModal}
            >
                <CloseIcon />
            </IconButton>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageComponent;
