import React, { useState } from "react";
import { MultiSelect } from "primereact/multiselect";
import "primereact/resources/themes/saga-blue/theme.css"; // Choose a theme
import "primereact/resources/primereact.min.css"; // Core PrimeReact CSS
import "primeicons/primeicons.css"; // Icons CSS

export default function MultiSelectDropDown({ selectOptions, onItemChange }) {
  const [menuItems, setMenuItems] = useState();

  const handleChange = (event) => {
    const values = event.value.map((item) => item.itemValue);
    setMenuItems(event.value);
    onItemChange(values);
  };

  return (
    <div className="card">
      <MultiSelect
        value={menuItems}
        onChange={handleChange}
        options={selectOptions}
        optionLabel="desc"
        dropdownIcon={<div className="custom-caret"></div>}
        itemClassName="text-base text-light text-xl"
        panelClassName="rounded-3xl border"
        showSelectAll={false}
        scrollHeight="275px"
        placeholder="Filter"
        className="md:w-20rem flex h-[38px] w-[147px] items-center rounded-full border border-[#A3A8B1] pl-3 text-base text-black shadow-md hover:shadow-lg md:text-xl"
      />
    </div>
  );
}
