import React, { useState } from 'react';
import { Inter } from "next/font/google";
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';

const inter = Inter({ subsets: ["latin"] });

const CustomCaretIcon = () => (
    <div className="custom-caret mr-4"></div>
);

const MultiSelectDropDown = ({ selectOptions, onItemChange }) => {
    const [menuItem, setMenuItem] = useState([]);

    const handleChange = (event) => {
        const { target: { value } } = event;
        const newValues = typeof value === 'string' ? value.split(',') : value;
        setMenuItem(newValues);
        onItemChange(newValues);
    };

    // Map item.values to item.desc for selected values
    const getSelectedDesc = (selectedValues) => {
        return selectOptions
            .filter(option => selectedValues.includes(option.itemValue))
            .map(option => option.desc)
            .join(', ');
    };

    return (
        <FormControl sx={{ width: 300 }} size="small">
            <InputLabel className={`${inter.className} font-light text-2xl`}>Filter</InputLabel>
            <Select
                multiple
                value={menuItem}
                IconComponent={CustomCaretIcon}
                onChange={handleChange}
                label="Filter"
                input={<OutlinedInput label="Filter" sx={{
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'black',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'black',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'black',
                    },
                }} />}
                renderValue={(selected) => getSelectedDesc(selected)}
                className={`${inter.className} rounded-full mr-1 md:mr-4 shadow-md transition-shadow hover:shadow-lg text-2xl font-light`}
            >
                {selectOptions.map((item) => (
                    <MenuItem key={item.itemValue} value={item.itemValue}>
                        <Checkbox checked={menuItem.includes(item.itemValue)} />
                        <ListItemText primary={item.desc} />
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};

export default MultiSelectDropDown;
