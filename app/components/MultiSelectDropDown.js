import React, { useState } from "react";
import { MultiSelect } from 'primereact/multiselect';
import 'primereact/resources/themes/saga-blue/theme.css';  // Choose a theme
import 'primereact/resources/primereact.min.css';         // Core PrimeReact CSS
import 'primeicons/primeicons.css';                       // Icons CSS

export default function MultiSelectDropDown({ selectOptions, onItemChange }) {
    const [menuItems, setMenuItems] = useState();

    const handleChange = (event) => {
        const values = event.value.map(item => item.itemValue);
        setMenuItems(event.value);
        onItemChange(values);
    };

    return (
        <div className="card flex justify-content-center">
            <MultiSelect
                value={menuItems}
                onChange={handleChange}

                options={selectOptions} optionLabel="desc"
                dropdownIcon={<div className="custom-caret"></div>}
                itemClassName="text-base text-light text-xl"
                panelClassName="rounded-3xl border"
                showSelectAll={false}
                scrollHeight="275px"
                placeholder="Filter"
                className="pl-3 text-base md:text-2xl font-light text-black shadow-md transition-shadow hover:shadow-lg w-[400px] mr-8 md:w-20rem border border-black rounded-full" />
        </div>
    );
}
