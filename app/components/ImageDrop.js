"use client";
import { React, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import CloseIcon from '@mui/icons-material/Close';

const ImageDrop = ({ onImagesDrop }) => {
    const [images, setImages] = useState([]);
    const [isHovering, setIsHovering] = useState(false); // used to change colour of box when an image is hovering

    const handleHoverOver = (event) => {
        event.preventDefault();
        setIsHovering(true);
    };

    const handleHoverLeave = () => {
        setIsHovering(false);
    };

    const handleClick = () => {
        document.getElementById('fileInput').click();
    };

    // passing the images to parent review component
    const updateImages = (newImages) => {
        setImages(newImages);
        onImagesDrop(newImages); // Pass images to parent
    };

    const handleDelete = (index) => {
        updateImages(images.filter((_, i) => i !== index))
    };

    const handleDrop = (event) => {
        event.preventDefault();
        // event.stopPropagation();
        const files = Array.from(event.dataTransfer.files);
        const imageFiles = files.filter(file => file.type.startsWith('image/'));
        updateImages(prevImages => [...prevImages, ...imageFiles]);
        setIsHovering(false);
    };


    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const imageFiles = files.filter(file => file.type.startsWith('image/'));
        updateImages(prevImages => [...prevImages, ...imageFiles]);
    };

    return (
        <Box
            sx={{
                border: isHovering ? '2px dashed #09538d' : '2px dashed grey',
                borderRadius: '20px',
                padding: '10px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: isHovering ? '#b6daf6' : 'white',
                maxHeight: '230px',
                Height: '200px',
            }}
            onDrop={handleDrop}
            onDragOver={handleHoverOver}
            onDragLeave={handleHoverLeave}
        >
            <input
                type="file"
                id="fileInput"
                multiple
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
            <div>
                <IconButton onClick={handleClick} >
                    <AddPhotoAlternateIcon sx={{ fontSize: '2.6rem' }} />
                </IconButton>
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: '-4px' }}>
                    <div className="text-md font-bold" style={{ marginBottom: '-4px' }}>
                        Click to add photos
                    </div>
                    <div className="text-sm" style={{ marginTop: '0' }}>
                        or drag and drop
                    </div>
                </div>
            </div>
            <div
                className="overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hidden pt-2"
                style={{ scrollBehavior: 'smooth' }} // Optional for smooth scrolling
            >
                {images.map((image, index) => (
                    <div key={index} style={{ position: 'relative', display: 'inline-block', margin: '5px' }}>
                        <img
                            src={URL.createObjectURL(image)}
                            alt={`preview-${index}`}
                            style={{ width: '90px', height: '90px', display: 'block', opacity: 0.6, borderRadius: '20px' }}
                        />
                        <IconButton onClick={() => handleDelete(index)} className="absolute top-0 right-0">
                            <CloseIcon className="text-black" />
                        </IconButton>
                    </div>
                ))}
            </div>

        </Box>
    );

};

export default ImageDrop;