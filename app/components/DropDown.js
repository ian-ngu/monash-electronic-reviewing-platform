"use client";
import { React, useState } from "react";

// drop down menum, pass in a list of strings of the options you want the user to choose from
const DropDown = ({ selectOptions: selectMenuOptions, onItemChange }) => {
  const [menuItem, setMenuItem] = useState({
    desc: "",
    itemValue: "6",
  });
  const handleChange = (event) => {
    // Get the selected value (ratingValue) from the event
    const selectedValue = event.target.value;
    // Find the selected item based on the rating value
    const selectedItem = selectMenuOptions.find(
      (item) => item.itemValue === selectedValue,
    );
    // Update state and pass rating value to the callback
    setMenuItem(selectedItem);
    onItemChange(selectedItem.itemValue);
  };

  return (
    <div className="font-light md:text-lg">
      <select
        className="h-full w-[147px] cursor-pointer justify-center rounded-full border border-[#A3A8B1] pl-3 shadow-md hover:shadow-lg"
        style={{ outlineWidth: "1px" }}
        value={menuItem.itemValue}
        onChange={handleChange}
      >
        {selectMenuOptions.map((item, index) => (
          <option key={index} value={item.itemValue}>
            {item.desc}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DropDown;
