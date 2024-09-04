"use client";
import { React, useState } from 'react';

// drop down menum, pass in a list of strings of the options you want the user to choose from
const DropDown = ({ selectOptions: selectMenuOptions, onRatingChange }) => {
    const [menuItem, setMenuItem] = useState({
        desc: "", itemValue: 6
    });
    const handleChange = (event) => {
        // Get the selected value (ratingValue) from the event
        const selectedValue = parseInt(event.target.value);
        // Find the selected item based on the rating value
        const selectedItem = selectMenuOptions.find(item => item.itemValue === selectedValue);
        // Update state and pass rating value to the callback
        setMenuItem(selectedItem);
        onRatingChange(selectedItem.itemValue);
    };

    return (
        <select
            className="mr-8 rounded-full border-r-8 border-transparent px-4 py-2 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg outline outline-black"
            style={{ outlineWidth: '1px' }}
            value={menuItem.itemValue}
            onChange={handleChange}
        >
            {
                selectMenuOptions.map((item, index) => (
                    <option key={index} value={item.itemValue}>{item.desc}</option>
                ))
            }
        </select>
    );

};

export default DropDown;