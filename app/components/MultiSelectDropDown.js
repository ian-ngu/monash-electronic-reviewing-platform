"use client";
import React, { useState } from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';

const formatOptions = (options) => options.map(option => ({
    value: option.itemValue,
    label: option.desc
}));

const MultiSelectDropDown = ({ selectOptions: selectMenuOptions, onItemChange }) => {
    // Initialize with an empty array or predefined values if needed
    const [selectedItems, setSelectedItems] = useState([selectMenuOptions[0].desc]);

    const handleChange = (event) => {
        const selectedValues = event.target.value; // Get selected values as an array
        setSelectedItems(selectedValues); // Update state
        onItemChange(selectedValues); // Call the callback with new selected values
    };

    return (
        <Select
            className="mr-8 rounded-full px-4 py-2 md:text-2xl max-h-14 font-sans text-base md:text-2xl"
            multiple
            sx={{ '.MuiOutlinedInput-notchedOutline': { border: '1px solid black' } }}
            value={selectedItems}
            onChange={handleChange}
            renderValue={(selected) => selected.join(', ')}

        >
            {selectMenuOptions.map((item) => (
                <MenuItem
                    key={item.itemValue}
                    value={item.itemValue}
                    className="text-base font-light bg-white text-black hover:bg-gray-100 md:text-2xl"
                // style={{ borderBottom: '1px solid #e5e7eb' }} // Border for menu items
                >
                    <Checkbox checked={selectedItems.indexOf(item.itemValue) > -1} />
                    <ListItemText primary={item.desc} />
                </MenuItem>
            ))}
        </Select>

    );
};

export default MultiSelectDropDown;

// className="text-black shadow-md transition-shadow hover:shadow-lg "



