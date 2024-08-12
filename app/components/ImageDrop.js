"use client";
import { React, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';

const ImageDrop = () => {
    const [images, setImages] = useState([]);
    const [isHovering, setIsHovering] = useState(false); // used to change colour of box when an image is hovering

    const handleDragOver = (event) => {
        event.preventDefault();
        setIsHovering(true);
    };

    const handleDragLeave = () => {
        setIsHovering(false);
    };



    const handleDrop = (event) => {
        event.preventDefault();
        // event.stopPropagation();
        const files = Array.from(event.dataTransfer.files);
        const imageFiles = files.filter(file => file.type.startsWith('image/'));
        setImages(prevImages => [...prevImages, ...imageFiles]);
    };

    const handleClick = () => {
        document.getElementById('fileInput').click();
    };

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const imageFiles = files.filter(file => file.type.startsWith('image/'));
        setImages(prevImages => [...prevImages, ...imageFiles]);
    };

    return (
        <Box
            sx={{
                border: isHovering ? '2px dashed #09538d' : '2px dashed grey',
                borderRadius: '20px',
                padding: '20px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: isHovering ? '#b6daf6' : 'white',
                maxHeight: '200px',
                Height: '200px',
            }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
        >
            <input
                type="file"
                id="fileInput"
                multiple
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
            <IconButton onClick={handleClick} >
                <AddPhotoAlternateIcon sx={{ fontSize: '2.7rem' }} />
            </IconButton>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="text-md font-bold" style={{ marginBottom: '-4px' }}>
                    Click to add photos
                </div>
                <div className="text-sm" style={{ marginTop: '0' }}>
                    or drag and drop
                </div>
            </div>
            <Box sx={{ marginTop: '10px' }}>
                {images.map((image, index) => (
                    <img
                        key={index}
                        src={URL.createObjectURL(image)}
                        alt={`preview-${index}`}
                        style={{ width: '100px', height: '100px', margin: '5px' }}
                    />
                ))}
            </Box>
        </Box>
    );

};

export default ImageDrop;