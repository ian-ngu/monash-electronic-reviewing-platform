"use client";
import { React, useState } from 'react';

// drop down menum, pass in a list of strings of the options you want the user to choose from
const DropDown = ({ selectOptions: selectMenuOptions }) => {
    const [menuItem, setMenuItem] = useState("");

    const handleChange = (event) => {
        setMenuItem(event.target.value);
    };

    return (
        <select
            className="mr-8 rounded-full border-r-8 border-transparent px-4 py-2 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg outline outline-black"
            style={{ outlineWidth: '1px' }}
            value={menuItem}
            onChange={handleChange}
        >
            {
                selectMenuOptions.map((item, index) => (
                    <option key={index} value={item}>{item}</option>
                ))
            }
        </select>
    );

};

export default DropDown;